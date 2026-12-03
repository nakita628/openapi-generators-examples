import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'param',
      Type.Object({
        importId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/imports/:importId/',
    tbValidator(
      'param',
      Type.Object({
        importId: Type.String({ pattern: '^[0-9a-zA-Z]+$', minLength: 10, maxLength: 10 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/imports/',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        importId: Type.String({
          pattern: '^[0-9a-zA-Z]+$',
          minLength: 10,
          maxLength: 10,
          description:
            'The unique identifier for the import. It is included in the response from the <a href="https://docs.aws.amazon.com/lexv2/latest/APIReference/API_CreateUploadUrl.html">CreateUploadUrl</a> operation.',
        }),
        resourceSpecification: Type.Object(
          {
            botImportSpecification: Type.Optional(
              Type.Intersect([
                BotImportSpecificationSchema,
                Type.Any({ description: 'Parameters for importing a bot.' }),
              ]),
            ),
            botLocaleImportSpecification: Type.Optional(
              Type.Intersect([
                BotLocaleImportSpecificationSchema,
                Type.Any({ description: 'Parameters for importing a bot locale.' }),
              ]),
            ),
            customVocabularyImportSpecification: Type.Optional(
              CustomVocabularyImportSpecificationSchema,
            ),
          },
          {
            description:
              'Provides information about the bot or bot locale that you want to import. You can specify the <code>botImportSpecification</code> or the <code>botLocaleImportSpecification</code>, but not both.',
          },
        ),
        mergeStrategy: Type.Union(
          [Type.Literal('Overwrite'), Type.Literal('FailOnConflict'), Type.Literal('Append')],
          {
            description:
              'The strategy to use when there is a name conflict between the imported resource and an existing resource. When the merge strategy is <code>FailOnConflict</code> existing resources are not overwritten and the import fails.',
          },
        ),
        filePassword: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 1024,
            description:
              'The password used to encrypt the zip archive that contains the resource definition. You should always encrypt the zip archive to protect it during transit between your site and Amazon Lex.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/imports/',
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        botId: Type.Optional(
          Type.String({
            pattern: '^[0-9a-zA-Z]+$',
            minLength: 10,
            maxLength: 10,
            description: 'The unique identifier that Amazon Lex assigned to the bot.',
          }),
        ),
        botVersion: Type.Optional(
          Type.String({
            pattern: '^DRAFT$',
            minLength: 5,
            maxLength: 5,
            description: 'The version of the bot to list imports for.',
          }),
        ),
        sortBy: Type.Optional(
          Type.Object(
            {
              attribute: Type.Optional(
                Type.Intersect([
                  ImportSortAttributeSchema,
                  Type.Any({ description: 'The export field to use for sorting.' }),
                ]),
              ),
              order: Type.Optional(
                Type.Intersect([
                  SortOrderSchema,
                  Type.Any({ description: 'The order to sort the list.' }),
                ]),
              ),
            },
            { description: 'Provides information for sorting a list of imports.' },
          ),
        ),
        filters: Type.Optional(
          Type.Array(ImportFilterSchema, {
            minItems: 1,
            maxItems: 1,
            description:
              'Provides the specification of a filter used to limit the bots in the response to only those that match the filter specification. You can only specify one filter and one string to filter on.',
          }),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 1000,
            description:
              'The maximum number of imports to return in each page of results. If there are fewer results than the max page size, only the actual number of results are returned.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description:
              '<p>If the response from the <code>ListImports</code> operation contains more results than specified in the <code>maxResults</code> parameter, a token is returned in the response.</p> <p>Use the returned token in the <code>nextToken</code> parameter of a <code>ListImports</code> request to return the next page of results. For a complete set of results, call the <code>ListImports</code> operation until the <code>nextToken</code> returned in the response is null.</p>',
          }),
        ),
        localeId: Type.Optional(
          Type.String({
            description:
              "Specifies the locale that should be present in the list. If you don't specify a resource type in the <code>filters</code> parameter, the list contains both bot locales and custom vocabularies.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
