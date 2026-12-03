import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ListExportsRequestFiltersExportIDsSchema } from '../components'

export const listExportsHandler = new Hono().post(
  '/ListExports',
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
            exportIDs: Type.Optional(
              Type.Intersect([
                ListExportsRequestFiltersExportIDsSchema,
                Type.Any({ description: 'List exports request filters export ids.' }),
              ]),
            ),
          },
          { description: 'List exports request filters.' },
        ),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 1000,
          description: 'List export request max results.',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          minLength: 0,
          maxLength: 2048,
          description: 'List export request next token.',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
