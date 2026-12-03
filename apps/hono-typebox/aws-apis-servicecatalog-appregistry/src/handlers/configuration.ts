import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TagQueryConfigurationSchema } from '../components'

export const configurationHandler = new Hono()
  .get(
    '/configuration',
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
    '/configuration',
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
        configuration: Type.Object(
          {
            tagQueryConfiguration: Type.Optional(
              Type.Intersect([
                TagQueryConfigurationSchema,
                Type.Any({ description: ' Includes the definition of a <code>tagQuery</code>. ' }),
              ]),
            ),
          },
          { description: ' Includes all of the AppRegistry settings. ' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
