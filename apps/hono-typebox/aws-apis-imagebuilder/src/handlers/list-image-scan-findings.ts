import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { ImageScanFindingsFilterSchema } from '../components'

export const listImageScanFindingsHandler = new Hono().post(
  '/ListImageScanFindings',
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
        Type.Array(ImageScanFindingsFilterSchema, {
          minItems: 1,
          maxItems: 1,
          description:
            "<p>An array of name value pairs that you can use to filter your results. You can use the following filters to streamline results:</p> <ul> <li> <p> <code>imageBuildVersionArn</code> </p> </li> <li> <p> <code>imagePipelineArn</code> </p> </li> <li> <p> <code>vulnerabilityId</code> </p> </li> <li> <p> <code>severity</code> </p> </li> </ul> <p>If you don't request a filter, then all findings in your account are listed.</p>",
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
