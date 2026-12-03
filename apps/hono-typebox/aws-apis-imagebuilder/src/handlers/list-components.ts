import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FilterSchema } from '../components'

export const listComponentsHandler = new Hono().post(
  '/ListComponents',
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
              'Filters results based on the type of owner for the component. By default, this request returns a list of components that your account owns. To see results for other types of owners, you can specify components that Amazon manages, third party components, or components that other accounts have shared with you.',
          },
        ),
      ),
      filters: Type.Optional(
        Type.Array(FilterSchema, {
          minItems: 1,
          maxItems: 10,
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>description</code> </p> </li> <li> <p> <code>name</code> </p> </li> <li> <p> <code>platform</code> </p> </li> <li> <p> <code>supportedOsVersion</code> </p> </li> <li> <p> <code>type</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        }),
      ),
      byName: Type.Optional(
        Type.Boolean({ description: 'Returns the list of components for the specified name.' }),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
