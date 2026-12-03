import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BotExportSpecificationSchema,
  BotLocaleExportSpecificationSchema,
  CustomVocabularyExportSpecificationSchema,
  SortOrderSchema,
  ExportSortAttributeSchema,
  ExportFilterSchema,
} from '../components'

export const exportsHandler = new Hono()
  .put(
    '/exports/',
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      z.object({ maxResults: z.string().exactOptional(), nextToken: z.string().exactOptional() }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        exportId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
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
    sValidator(
      'param',
      z.object({
        exportId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        exportId: z
          .string()
          .regex(/^[0-9a-zA-Z]+$/)
          .length(10),
      }),
    ),
    sValidator(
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
