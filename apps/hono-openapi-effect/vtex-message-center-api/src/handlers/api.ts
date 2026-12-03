import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { _200OKSchema, _401UnauthorizedSchema } from '../components'

export const apiHandler = new Hono().post(
  '/api/mail-service/pvt/providers/:EmailProvider/dkim',
  describeRoute({
    description: 'Create DKIM keys for sender that was setup in VTEX mail servers',
    operationId: 'createDKIM',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              created: {
                summary: 'created summary',
                value: {
                  dkimKeys: [
                    "'n3zbltwizctxpgcmqrars4bmfdd3zlyo._domainkey.valdie.co','CNAME','n3zbltwizctxpgcmqrars4bmfdd3zlyo.dkim.amazonses.com'",
                    "'sq4iae4be52fhqq3wm44btttvndeecfv._domainkey.valdie.co','CNAME','sq4iae4be52fhqq3wm44btttvndeecfv.dkim.amazonses.com'",
                    "'n4z6g2g7yfy4pnhjklfesxrrkt4o2ha4._domainkey.valdie.co','CNAME','n4z6g2g7yfy4pnhjklfesxrrkt4o2ha4.dkim.amazonses.com'",
                  ],
                  status: 'created',
                },
              },
              emailNotFound: {
                summary: 'emailNotFound summary',
                value: { dkimKeys: null, status: 'emailNotFound' },
              },
              emailNotVerified: {
                summary: 'emailNotVerified summary',
                value: { dkimKeys: null, status: 'emailNotVerified' },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(_200OKSchema)),
          },
        },
        description: 'OK',
      },
      '401': {
        content: {
          'application/json': {
            examples: {
              unauthorized: {
                summary: 'unauthorized summary',
                value: {
                  status: 401,
                  title: 'Unauthorized',
                  traceId: '00-f8949e0e2a80ff4481b4375908349701-a6a7ecf8b50a2043-00',
                  type: 'https://tools.ietf.org/html/rfc7235#section-3.1',
                },
              },
            },
            schema: resolver(Schema.toStandardSchemaV1(_401UnauthorizedSchema)),
          },
        },
        description: 'Unauthorized',
      },
    },
    summary: 'Generate DKIM keys',
    tags: ['DKIM Configuration'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        EmailProvider: Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('help@valdie.co')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
