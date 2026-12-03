import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NonEmptyStringSchema } from '../components'

export const actionTargetsHandler = new Hono()
  .post(
    '/actionTargets',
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
        Name: Type.String({
          pattern: '.*\\S.*',
          description: 'The name of the custom action target. Can contain up to 20 characters.',
        }),
        Description: Type.String({
          pattern: '.*\\S.*',
          description: 'The description for the custom action target.',
        }),
        Id: Type.String({
          pattern: '.*\\S.*',
          description:
            'The ID for the custom action target. Can contain up to 20 alphanumeric characters.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/actionTargets/:ActionTargetArn',
    tbValidator('param', Type.Object({ ActionTargetArn: Type.String({ pattern: '.*\\S.*' }) })),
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
  .patch(
    '/actionTargets/:ActionTargetArn',
    tbValidator('param', Type.Object({ ActionTargetArn: Type.String({ pattern: '.*\\S.*' }) })),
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
        Name: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            description: 'The updated name of the custom action target.',
          }),
        ),
        Description: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            description: 'The updated description for the custom action target.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/actionTargets/get',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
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
        ActionTargetArns: Type.Optional(
          Type.Array(NonEmptyStringSchema, {
            description:
              'A list of custom action target ARNs for the custom action targets to retrieve.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            description:
              '<p>The token that is required for pagination. On your first call to the <code>DescribeActionTargets</code> operation, set the value of this parameter to <code>NULL</code>.</p> <p>For subsequent calls to the operation, to continue listing data, set the value of this parameter to the value returned from the previous response.</p>',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description: 'The maximum number of results to return.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
