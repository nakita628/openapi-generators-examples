import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TagValueSchema } from '../components'

export const workspacesHandler = new Hono()
  .get(
    '/workspaces/:workspaceId/alertmanager/definition',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId/alertmanager/definition',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The alert manager definition data.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/alertmanager/definition',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The alert manager definition data.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId/alertmanager/definition',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/logging',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId/logging',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        logGroupArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
            ),
          ),
          v.description(
            'The ARN of the CW log group to which the vended log data will be published.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/logging',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        logGroupArn: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^arn:aws[a-z0-9-]*:logs:[a-z0-9-]+:\d{12}:log-group:[A-Za-z0-9\.\-\_\#\/]{1,512}\:\*$/,
            ),
          ),
          v.description(
            'The ARN of the CW log group to which the vended log data will be published.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId/logging',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/rulegroupsnamespaces',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          name: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
              v.minCodePoints(1),
              v.maxCodePoints(64),
            ),
            v.description('The namespace name that the rule group belong to.'),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description('A token used to access the next page in a paginated result set.'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/rulegroupsnamespaces',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The rule groups namespace data.')),
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        tags: v.optional(
          v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The list of tags assigned to the resource.'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces',
    sValidator(
      'query',
      v.partial(
        v.object({
          alias: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('A user-assigned workspace alias.'),
          ),
          maxResults: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(1000),
          ),
          nextToken: v.pipe(
            v.string(),
            v.description('A token used to access the next page in a paginated result set.'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          alias: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('A user-assigned workspace alias.'),
          ),
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
          tags: v.pipe(
            v.record(v.string(), TagValueSchema),
            v.description('The list of tags assigned to the resource.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        ),
        data: v.pipe(v.string(), v.description('The rule groups namespace data.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId/rulegroupsnamespaces/:name',
    sValidator(
      'param',
      v.object({
        name: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('The namespace name that the rule group belong to.'),
        ),
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/workspaces/:workspaceId',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/workspaces/:workspaceId',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/workspaces/:workspaceId/alias',
    sValidator(
      'param',
      v.object({
        workspaceId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/[0-9A-Za-z][-.0-9A-Z_a-z]*/),
            v.minCodePoints(1),
            v.maxCodePoints(64),
          ),
          v.description('A workspace ID.'),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          alias: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
            v.description('A user-assigned workspace alias.'),
          ),
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/[!-~]+/), v.minCodePoints(1), v.maxCodePoints(64)),
            v.description('An identifier used to ensure the idempotency of a write request.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
