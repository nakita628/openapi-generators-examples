import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BooleanSchema, ApplicationIDsFilterSchema, WaveIDsFilterSchema } from '../components'

export const listApplicationsHandler = new Hono().post(
  '/ListApplications',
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
      filters: Type.Optional(
        Type.Object(
          {
            applicationIDs: Type.Optional(
              Type.Intersect([
                ApplicationIDsFilterSchema,
                Type.Any({ description: 'Filter applications list by application ID.' }),
              ]),
            ),
            isArchived: Type.Optional(
              Type.Intersect([
                BooleanSchema,
                Type.Any({ description: 'Filter applications list by archival status.' }),
              ]),
            ),
            waveIDs: Type.Optional(
              Type.Intersect([
                WaveIDsFilterSchema,
                Type.Any({ description: 'Filter applications list by wave ID.' }),
              ]),
            ),
          },
          { description: 'Applications list filters.' },
        ),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description: 'Maximum results to return when listing applications.',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({ minLength: 0, maxLength: 2048, description: 'Request next token.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
