import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ThrottlingExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  PreconditionFailedExceptionSchema,
  ConflictExceptionSchema,
  DeleteImportResponseSchema,
  DescribeImportResponseSchema,
  SortOrderSchema,
  ListImportsResponseSchema,
  ImportSortAttributeSchema,
  ImportFilterSchema,
  StartImportResponseSchema,
  BotImportSpecificationSchema,
  BotLocaleImportSpecificationSchema,
  CustomVocabularyImportSpecificationSchema,
} from '../components'

export const importsHandler = new Hono()
  .get(
    '/imports/:importId/',
    describeRoute({
      operationId: 'DescribeImport',
      description: 'Gets information about a specific import.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DescribeImportResponseSchema) } },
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
      type({
        importId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/imports/:importId/',
    describeRoute({
      operationId: 'DeleteImport',
      description: 'Removes a previous import and the associated file stored in an S3 bucket.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(DeleteImportResponseSchema) } },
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
      type({
        importId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters')),
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/imports/',
    describeRoute({
      operationId: 'StartImport',
      description:
        'Starts importing a bot, bot locale, or custom vocabulary from a zip archive that you uploaded to an S3 bucket.',
      responses: {
        '202': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(StartImportResponseSchema) } },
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        importId: type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
          .describe(
            'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
          ),
        resourceSpecification: type({
          'botImportSpecification?': type(BotImportSpecificationSchema).and(
            type('unknown').describe('Parameters for importing a bot.'),
          ),
          'botLocaleImportSpecification?': type(BotLocaleImportSpecificationSchema).and(
            type('unknown').describe('Parameters for importing a bot locale.'),
          ),
          'customVocabularyImportSpecification?': CustomVocabularyImportSpecificationSchema,
        }).describe(
          'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
        ),
        mergeStrategy: type("'Overwrite' | 'FailOnConflict' | 'Append'").describe(
          'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
        ),
        'filePassword?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
          .describe(
            'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/',
    describeRoute({
      operationId: 'ListImports',
      description:
        'Lists the imports for a bot, bot locale, or custom vocabulary. Imports are kept in the list for 7 days.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListImportsResponseSchema) } },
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
    validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        'botId?': type('string')
          .and(/^[0-9a-zA-Z]+$/)
          .narrow((data, ctx) => [...data].length === 10 || ctx.mustBe('exactly 10 characters'))
          .describe('The unique identifier that Amazon Lex assigned to the bot.'),
        'botVersion?': type('string')
          .and(/^DRAFT$/)
          .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
          .describe('The version of the bot to list imports for.'),
        'sortBy?': type({
          'attribute?': type(ImportSortAttributeSchema).and(
            type('unknown').describe('The export field to use for sorting.'),
          ),
          'order?': type(SortOrderSchema).and(
            type('unknown').describe('The order to sort the list.'),
          ),
        }).describe('Provides information for sorting a list of imports.'),
        'filters?': type(type(ImportFilterSchema).array())
          .and(type('unknown[] == 1'))
          .describe(
            'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          ),
        'maxResults?': type('number.integer >= 1 & number.integer <= 1000').describe(
          'The maximum number of imports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
        ),
        'nextToken?': type('string').describe(
          '<p>If the response from the <code>ListImports</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListImports</code> request to return the next page of results. For a complete set of results, call the <code>ListImports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
        ),
        'localeId?': type('string').describe(
          "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
