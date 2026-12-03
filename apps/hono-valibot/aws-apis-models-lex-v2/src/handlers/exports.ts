import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        resourceSpecification: v.pipe(
          v.partial(
            v.object({
              botExportSpecification: v.intersect([
                BotExportSpecificationSchema,
                v.pipe(v.any(), v.description('Parameters for exporting a bot.')),
              ]),
              botLocaleExportSpecification: v.intersect([
                BotLocaleExportSpecificationSchema,
                v.pipe(v.any(), v.description('Parameters for exporting a bot locale.')),
              ]),
              customVocabularyExportSpecification: v.intersect([
                CustomVocabularyExportSpecificationSchema,
                v.pipe(
                  v.any(),
                  v.description('The parameters required to export a custom vocabulary.'),
                ),
              ]),
            }),
          ),
          v.description(
            'Provides information about the bot or bot locale that you want to export. You can specify the <code>botExportSpecification</code> or the <code>botLocaleExportSpecification</code>, but not both.',
          ),
        ),
        fileFormat: v.pipe(
          v.picklist(['LexJson', 'TSV']),
          v.description('The file format of the bot or bot locale definition files.'),
        ),
        filePassword: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'An password to use to encrypt the exported archive. Using a password is optional, but you should encrypt the archive to protect the data in transit between Amazon Lex and your local computer.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/exports/',
    sValidator('query', v.partial(v.object({ maxResults: v.string(), nextToken: v.string() }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          botId: v.pipe(
            v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
            v.description('The unique identifier that Amazon Lex assigned to the bot.'),
          ),
          botVersion: v.pipe(
            v.pipe(v.string(), v.regex(/^(DRAFT|[0-9]+)$/), v.minCodePoints(1), v.maxCodePoints(5)),
            v.description('The version of the bot to list exports for. '),
          ),
          sortBy: v.pipe(
            v.partial(
              v.object({
                attribute: v.intersect([
                  ExportSortAttributeSchema,
                  v.pipe(v.any(), v.description('The export field to use for sorting.')),
                ]),
                order: v.intersect([
                  SortOrderSchema,
                  v.pipe(v.any(), v.description('The order to sort the list.')),
                ]),
              }),
            ),
            v.description('Provides information about sorting a list of exports.'),
          ),
          filters: v.pipe(
            v.pipe(v.array(ExportFilterSchema), v.length(1)),
            v.description(
              'Provides the specification of a filter used to limit the exports in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
            ),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description(
              'The maximum number of exports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
            ),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              '<p>If the response from the <code>ListExports</code> operation contains more results that specified in the <code>maxResults</code> parameter, a token is returned in the response. </p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListExports</code> request to return the next page of results. For a complete set of results, call the <code>ListExports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
            ),
          ),
          localeId: v.pipe(
            v.string(),
            v.description(
              "Specifies the resources that should be exported. If you don't specify a resource type in the <code>filters</code> parameter, both bot locales and custom vocabularies are exported.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/exports/:exportId/',
    sValidator(
      'param',
      v.object({ exportId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/exports/:exportId/',
    sValidator(
      'param',
      v.object({ exportId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          filePassword: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description('The new password to use to encrypt the export zip archive.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/exports/:exportId/',
    sValidator(
      'param',
      v.object({ exportId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
