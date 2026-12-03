import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { FilterSchema } from '../components'

export const listImagePipelineImagesHandler = new Hono().post(
  '/ListImagePipelineImages',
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
      imagePipelineArn: Type.String({
        pattern: '^arn:aws[^:]*:imagebuilder:[^:]+:(?:[0-9]{12}|aws):image-pipeline/[a-z0-9-_]+$',
        description:
          'The Amazon Resource Name (ARN) of the image pipeline whose images you want to view.',
      }),
      filters: Type.Optional(
        Type.Array(FilterSchema, {
          minItems: 1,
          maxItems: 10,
          description:
            '<p>Use the following filters to streamline results:</p> <ul> <li> <p> <code>name</code> </p> </li> <li> <p> <code>version</code> </p> </li> </ul>',
        }),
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
