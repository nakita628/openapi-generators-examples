import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ThrottlingExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  PreconditionFailedExceptionSchema,
  ConflictExceptionSchema,
  CreateExportResponseSchema,
  BotExportSpecificationSchema,
  BotLocaleExportSpecificationSchema,
  CustomVocabularyExportSpecificationSchema,
  DeleteExportResponseSchema,
  DescribeExportResponseSchema,
  SortOrderSchema,
  ListExportsResponseSchema,
  ExportSortAttributeSchema,
  ExportFilterSchema,
  UpdateExportResponseSchema,
} from '../components'

export const exportsHandler = new Hono()
  .put(
    '/exports/',
    describeRoute({
      operationId: 'CreateExport',
      description:
        '<p>Creates a zip archive containing the contents of a bot or a bot locale. The archive contains a directory structure that contains JSON files that define the bot.</p> <p>You can create an archive that contains the complete definition of a bot, or you can specify that the archive contain only the definition of a single bot locale.</p> <p>For more information about exporting bots, and about the structure of the export archive, see <a href="https://docs.aws.amazon.com/lexv2/latest/dg/importing-exporting.html"> Importing and exporting bots </a> </p>',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(CreateExportResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        resourceSpecification: z
          .object({
            botExportSpecification: z
              .intersection(
                BotExportSpecificationSchema,
                z.any().meta({ description: 'Parameters for exporting a bot.' }),
              )
              .exactOptional(),
            botLocaleExportSpecification: z
              .intersection(
                BotLocaleExportSpecificationSchema,
                z.any().meta({ description: 'Parameters for exporting a bot locale.' }),
              )
              .exactOptional(),
            customVocabularyExportSpecification: z
              .intersection(
                CustomVocabularyExportSpecificationSchema,
                z
                  .any()
                  .meta({ description: 'The parameters required to export a custom vocabulary.' }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
          }),
        fileFormat: z
          .enum(['LexJson', 'TSV'])
          .meta({ description: 'The file format of the bot or bot locale definition files.' }),
        filePassword: z
          .string()
          .min(1)
          .max(1024)
          .meta({
            description:
              'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/',
    describeRoute({
      operationId: 'ListExports',
      description:
        'Lists the exports for a bot, bot locale, or custom vocabulary. Exports are kept in the list for 7 days.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListExportsResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        botId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10)
          .meta({ description: 'The unique identifier that Amazon Lex assigned to the bot.' })
          .exactOptional(),
        botVersion: z
          .string()
          .regex(/^(DRAFT|[0-9]+)$/)
          .min(1)
          .max(5)
          .meta({ description: 'The version of the bot to list exports for. ' })
          .exactOptional(),
        sortBy: z
          .object({
            attribute: z
              .intersection(
                ExportSortAttributeSchema,
                z.any().meta({ description: 'The export field to use for sorting.' }),
              )
              .exactOptional(),
            order: z
              .intersection(
                SortOrderSchema,
                z.any().meta({ description: 'The order to sort the list.' }),
              )
              .exactOptional(),
          })
          .meta({ description: 'Provides information about sorting a list of exports.' })
          .exactOptional(),
        filters: z
          .array(ExportFilterSchema)
          .length(1)
          .meta({
            description:
              'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          })
          .exactOptional(),
        maxResults: z
          .int()
          .min(1)
          .max(1000)
          .meta({
            description:
              'The maximum number of exports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          })
          .exactOptional(),
        nextToken: z
          .string()
          .meta({
            description:
              '<p>If the response from the <code>ListExports</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListExports</code> request to return the next page of results. For a complete set of results, call the <code>ListExports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
          })
          .exactOptional(),
        localeId: z
          .string()
          .meta({
            description:
              "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/exports/:exportId/',
    describeRoute({
      operationId: 'DescribeExport',
      description: 'Gets information about a specific export.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeExportResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '482': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        exportId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/exports/:exportId/',
    describeRoute({
      operationId: 'UpdateExport',
      description:
        '<p>Updates the password used to protect an export zip archive.</p> <p>The password is not required. If you don\'t supply a password, Amazon Lex generates a zip file that is not protected by a password. This is the archive that is available at the pre-signed S3 URL provided by the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_DescribeExport.html">DescribeExport</a> operation.</p>',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(UpdateExportResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
        '484': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
        },
        '485': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        exportId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    validator(
      'json',
      z.object({
        filePassword: z
          .string()
          .min(1)
          .max(1024)
          .meta({ description: 'The new password to use to encrypt the export zip archive.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/exports/:exportId/',
    describeRoute({
      operationId: 'DeleteExport',
      description: 'Removes a previous export and the associated files stored in an S3 bucket.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteExportResponseSchema) } },
        },
        '480': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '481': {
          description: 'ServiceQuotaExceededException',
          content: {
            'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) },
          },
        },
        '482': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
        '483': {
          description: 'PreconditionFailedException',
          content: { 'application/json': { schema: resolver(PreconditionFailedExceptionSchema) } },
        },
        '484': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        exportId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
