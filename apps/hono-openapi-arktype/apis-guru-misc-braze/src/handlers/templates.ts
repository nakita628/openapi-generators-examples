import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'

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
    validator('query', type({ 'email_template_id?': 'string' })),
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
      type({
        'modified_after?': 'string',
        'modified_before?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
