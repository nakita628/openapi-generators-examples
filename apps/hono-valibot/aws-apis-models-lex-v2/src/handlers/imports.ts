import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  SortOrderSchema,
  ImportSortAttributeSchema,
  ImportFilterSchema,
  BotImportSpecificationSchema,
  BotLocaleImportSpecificationSchema,
  CustomVocabularyImportSpecificationSchema,
} from '../components'

export const importsHandler = new Hono()
  .get(
    '/imports/:importId/',
    sValidator(
      'param',
      v.object({ importId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }),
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
  .delete(
    '/imports/:importId/',
    sValidator(
      'param',
      v.object({ importId: v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)) }),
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
    '/imports/',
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
        importId: v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9a-zA-Z]+$/), v.codePoints(10)),
          v.description(
            'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
          ),
        ),
        resourceSpecification: v.pipe(
          v.partial(
            v.object({
              botImportSpecification: v.intersect([
                BotImportSpecificationSchema,
                v.pipe(v.any(), v.description('Parameters for importing a bot.')),
              ]),
              botLocaleImportSpecification: v.intersect([
                BotLocaleImportSpecificationSchema,
                v.pipe(v.any(), v.description('Parameters for importing a bot locale.')),
              ]),
              customVocabularyImportSpecification: CustomVocabularyImportSpecificationSchema,
            }),
          ),
          v.description(
            'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
          ),
        ),
        mergeStrategy: v.pipe(
          v.picklist(['Overwrite', 'FailOnConflict', 'Append']),
          v.description(
            'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
          ),
        ),
        filePassword: v.optional(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024)),
            v.description(
              'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/',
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
            v.pipe(v.string(), v.regex(/^DRAFT$/), v.codePoints(5)),
            v.description('The version of the bot to list imports for.'),
          ),
          sortBy: v.pipe(
            v.partial(
              v.object({
                attribute: v.intersect([
                  ImportSortAttributeSchema,
                  v.pipe(v.any(), v.description('The export field to use for sorting.')),
                ]),
                order: v.intersect([
                  SortOrderSchema,
                  v.pipe(v.any(), v.description('The order to sort the list.')),
                ]),
              }),
            ),
            v.description('Provides information for sorting a list of imports.'),
          ),
          filters: v.pipe(
            v.pipe(v.array(ImportFilterSchema), v.length(1)),
            v.description(
              'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
            ),
          ),
          maxResults: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1000)),
            v.description(
              'The maximum number of imports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
            ),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description(
              '<p>If the response from the <code>ListImports</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListImports</code> request to return the next page of results. For a complete set of results, call the <code>ListImports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
            ),
          ),
          localeId: v.pipe(
            v.string(),
            v.description(
              "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
