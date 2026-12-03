import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FilterSchema } from '../components'

export const listImagesHandler = new Hono().post(
  '/ListImages',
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
      owner: Type.Optional(
        Type.Union(
          [
            Type.Literal('Self'),
            Type.Literal('Shared'),
            Type.Literal('Amazon'),
            Type.Literal('ThirdParty'),
          ],
          {
            description:
              'The owner defines which images you want to list. By default, this request will only show images owned by your account. You can use this field to specify if you want to view images owned by yourself, by Amazon, or those images that have been shared with you by other customers.',
          },
        ),
      ),
      filters: Type.Optional(
        Type.Array(FilterSchema, {
          minItems: 1,
          maxItems: 10,
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>osVersion</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        }),
      ),
      byName: Type.Optional(
        Type.Boolean({ description: 'Requests a list of images with a specific recipe name.' }),
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 25,
          description: 'The maximum items to return in a request.',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 65535,
          description:
            'A token to specify where to start paginating. This is the NextToken from a previously truncated response.',
        }),
      ),
      includeDeprecated: Type.Optional(
        Type.Boolean({ description: 'Includes deprecated images in the response list.' }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
