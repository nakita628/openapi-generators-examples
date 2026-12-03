import { Elysia } from 'elysia'
import { ErrorSchemaSchema, GoTrueSecuritySchema } from '../../components/schemas'
import { MagiclinkModel } from './model'

export const magiclink = new Elysia()
  .model({ ErrorSchema: ErrorSchemaSchema, GoTrueSecurity: GoTrueSecuritySchema })
  .post('/magiclink', ({ body }) => { throw new Error('Not implemented') }, {
    body: MagiclinkModel.postMagiclinkBody,
    response: {
      200: MagiclinkModel.postMagiclinkResponse200,
      400: 'ErrorSchema',
      422: 'ErrorSchema',
      429: MagiclinkModel.postMagiclinkResponse429,
    },
    detail: {
      tags: ['auth'],
      summary: 'Authenticate a user by sending them a magic link.',
      description:
        'A magic link is a special type of URL that includes a One-Time Password. When a user visits this link in a browser they are immediately authenticated.\n',
      operationId: 'postMagiclink',
      security: [{ APIKeyAuth: [] }],
    },
  })
