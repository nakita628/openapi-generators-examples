import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TagValueSchema } from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/:workspaceId/alertmanager/definition',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId/alertmanager/definition',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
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
        clientToken: Type.Optional(
          Type.String({
            pattern: '[!-~]+',
            minLength: 1,
            maxLength: 64,
            description: 'An identifier used to ensure the idempotency of a write request.',
          }),
        ),
        data: Type.String({ description: 'The alert manager definition data.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/alertmanager/definition',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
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
        clientToken: Type.Optional(
          Type.String({
            pattern: '[!-~]+',
            minLength: 1,
            maxLength: 64,
            description: 'An identifier used to ensure the idempotency of a write request.',
          }),
        ),
        data: Type.String({ description: 'The alert manager definition data.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId/alertmanager/definition',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            pattern: '[!-~]+',
            minLength: 1,
            maxLength: 64,
            description: 'An identifier used to ensure the idempotency of a write request.',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/logging',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId/logging',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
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
        clientToken: Type.Optional(
          Type.String({
            pattern: '[!-~]+',
            minLength: 1,
            maxLength: 64,
            description: 'An identifier used to ensure the idempotency of a write request.',
          }),
        ),
        logGroupArn: Type.String({
          pattern:
            '^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\\d{12}:log-group:[A-Za-z0-9\\.\\-\\_\\#/]{1,512}\\:\\*$',
          description:
            'The ARN of the CW log group to which the vended log data will be published.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/logging',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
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
        clientToken: Type.Optional(
          Type.String({
            pattern: '[!-~]+',
            minLength: 1,
            maxLength: 64,
            description: 'An identifier used to ensure the idempotency of a write request.',
          }),
        ),
        logGroupArn: Type.String({
          pattern:
            '^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\\d{12}:log-group:[A-Za-z0-9\\.\\-\\_\\#/]{1,512}\\:\\*$',
          description:
            'The ARN of the CW log group to which the vended log data will be published.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId/logging',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            pattern: '[!-~]+',
            minLength: 1,
            maxLength: 64,
            description: 'An identifier used to ensure the idempotency of a write request.',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/rulegroupsnamespaces',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        name: Type.Optional(
          Type.String({
            pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
            minLength: 1,
            maxLength: 64,
            description: 'The namespace name that the rule group belong to.',
          }),
        ),
        nextToken: Type.Optional(
          Type.String({
            description: 'A token used to access the next page in a paginated result set.',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/rulegroupsnamespaces',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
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
        clientToken: Type.Optional(
          Type.String({
            pattern: '[!-~]+',
            minLength: 1,
            maxLength: 64,
            description: 'An identifier used to ensure the idempotency of a write request.',
          }),
        ),
        data: Type.String({ description: 'The rule groups namespace data.' }),
        name: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'The namespace name that the rule group belong to.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description: 'The list of tags assigned to the resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces',
    tbValidator(
      'query',
      Type.Object({
        alias: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'A user-assigned workspace alias.',
          }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        nextToken: Type.Optional(
          Type.String({
            description: 'A token used to access the next page in a paginated result set.',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces',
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
        alias: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'A user-assigned workspace alias.',
          }),
        ),
        clientToken: Type.Optional(
          Type.String({
            pattern: '[!-~]+',
            minLength: 1,
            maxLength: 64,
            description: 'An identifier used to ensure the idempotency of a write request.',
          }),
        ),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 0,
            maxProperties: 50,
            description: 'The list of tags assigned to the resource.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'The namespace name that the rule group belong to.',
        }),
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'The namespace name that the rule group belong to.',
        }),
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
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
        clientToken: Type.Optional(
          Type.String({
            pattern: '[!-~]+',
            minLength: 1,
            maxLength: 64,
            description: 'An identifier used to ensure the idempotency of a write request.',
          }),
        ),
        data: Type.String({ description: 'The rule groups namespace data.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    tbValidator(
      'param',
      Type.Object({
        name: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'The namespace name that the rule group belong to.',
        }),
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            pattern: '[!-~]+',
            minLength: 1,
            maxLength: 64,
            description: 'An identifier used to ensure the idempotency of a write request.',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            pattern: '[!-~]+',
            minLength: 1,
            maxLength: 64,
            description: 'An identifier used to ensure the idempotency of a write request.',
          }),
        ),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/alias',
    tbValidator(
      'param',
      Type.Object({
        workspaceId: Type.String({
          pattern: '[0-9A-Za-z][-.0-9A-Z_a-z]*',
          minLength: 1,
          maxLength: 64,
          description: 'A workspace ID.',
        }),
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
        alias: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'A user-assigned workspace alias.',
          }),
        ),
        clientToken: Type.Optional(
          Type.String({
            pattern: '[!-~]+',
            minLength: 1,
            maxLength: 64,
            description: 'An identifier used to ensure the idempotency of a write request.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
