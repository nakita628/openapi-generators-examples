import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const templatesHandler = new Hono()
  .get(
    '/templates/email/info',
    describeRoute({
      description:
        'Use to get information on your email templates.\n\nUse the Template REST APIs to programmatically manage the email templates that you have stored on the Braze dashboard, on the Templates & Media page. Braze provides two endpoints for creating and updating your email templates.\n\n### Request Components\n- [Template Identifier](https://www.braze.com/docs/api/identifier_types/)',
      operationId: 'seeEmailTemplateInformation',
      responses: { '200': { description: '' } },
      summary: 'See Email Template Information',
      tags: ['Templates', 'Email Templates'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          email_template_id: Type.Optional(Type.String({ examples: ['{{email_template_id}}'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/email/list',
    describeRoute({
      description:
        'Use this endpoint to get a list of available templates in your Braze account.\n\nUse the Template REST APIs to programmatically manage the email templates that you have stored on the Braze dashboard, on the Templates & Media page. Braze provides two endpoints for creating and updating your email templates.\n\n### Successful Response Properties\n```json\n{\n  "count": number of templates returned\n  "templates": [template with the following properties]:\n    "email_template_id": (string) your email template\'s API Identifier,\n    "template_name": (string) the name of your email template,\n    "created_at": (string, in ISO 8601),\n    "updated_at": (string, in ISO 8601),\n    "tags": (array of strings) tags appended to the template\n}\n  ```',
      operationId: 'listAvailableEmailTemplates',
      responses: { '200': { description: '' } },
      summary: 'List Available Email Templates',
      tags: ['Templates', 'Email Templates'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          modified_after: Type.Optional(Type.String({ examples: ['2020-01-01T01:01:01.000000'] })),
          modified_before: Type.Optional(Type.String({ examples: ['2020-02-01T01:01:01.000000'] })),
          limit: Type.Optional(Type.String({ examples: ['1'] })),
          offset: Type.Optional(Type.String({ examples: ['0'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
