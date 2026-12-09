import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BatchInputCallbackCompletionBatchRequestSchema,
  CallbackCompletionRequestSchema,
  PublicActionDefinitionEggSchema,
  PublicActionDefinitionPatchSchema,
  PublicActionDefinitionRequiresObjectRequestSchema,
} from '../components'

export const automationHandler = new Hono()
  .get(
    '/automation/actions/2026-09/:appId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        archived: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/2026-09/:appId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', PublicActionDefinitionEggSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        archived: Type.Optional(
          Codec(
            Type.String({
              examples: [null],
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/automation/actions/2026-09/:appId/:definitionId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PublicActionDefinitionPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
        functionType: Type.Union(
          [
            Type.Literal('POST_ACTION_EXECUTION'),
            Type.Literal('POST_FETCH_OPTIONS'),
            Type.Literal('PRE_ACTION_EXECUTION'),
            Type.Literal('PRE_FETCH_OPTIONS'),
          ],
          { examples: [null] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
        functionType: Type.Union(
          [
            Type.Literal('POST_ACTION_EXECUTION'),
            Type.Literal('POST_FETCH_OPTIONS'),
            Type.Literal('PRE_ACTION_EXECUTION'),
            Type.Literal('PRE_FETCH_OPTIONS'),
          ],
          { examples: [null] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
        functionType: Type.Union(
          [
            Type.Literal('POST_ACTION_EXECUTION'),
            Type.Literal('POST_FETCH_OPTIONS'),
            Type.Literal('PRE_ACTION_EXECUTION'),
            Type.Literal('PRE_FETCH_OPTIONS'),
          ],
          { examples: [null] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
        functionId: Type.String({ examples: [null] }),
        functionType: Type.Union(
          [
            Type.Literal('POST_ACTION_EXECUTION'),
            Type.Literal('POST_FETCH_OPTIONS'),
            Type.Literal('PRE_ACTION_EXECUTION'),
            Type.Literal('PRE_FETCH_OPTIONS'),
          ],
          { examples: [null] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
        functionId: Type.String({ examples: [null] }),
        functionType: Type.Union(
          [
            Type.Literal('POST_ACTION_EXECUTION'),
            Type.Literal('POST_FETCH_OPTIONS'),
            Type.Literal('PRE_ACTION_EXECUTION'),
            Type.Literal('PRE_FETCH_OPTIONS'),
          ],
          { examples: [null] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/automation/actions/2026-09/:appId/:definitionId/functions/:functionType/:functionId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
        functionId: Type.String({ examples: [null] }),
        functionType: Type.Union(
          [
            Type.Literal('POST_ACTION_EXECUTION'),
            Type.Literal('POST_FETCH_OPTIONS'),
            Type.Literal('PRE_ACTION_EXECUTION'),
            Type.Literal('PRE_FETCH_OPTIONS'),
          ],
          { examples: [null] },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/2026-09/:appId/:definitionId/requires-object',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator('json', PublicActionDefinitionRequiresObjectRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        after: Type.Optional(Type.String({ examples: [null] })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= -2147483648,
                () => 'must be >= -2147483648',
              ),
              (value) => Number(value) <= 2147483647,
              () => 'must be <= 2147483647',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/automation/actions/2026-09/:appId/:definitionId/revisions/:revisionId',
    tbValidator(
      'param',
      Type.Object({
        appId: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ examples: [null], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= -2147483648,
              () => 'must be >= -2147483648',
            ),
            (value) => Number(value) <= 2147483647,
            () => 'must be <= 2147483647',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        definitionId: Type.String({ examples: [null] }),
        revisionId: Type.String({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/callbacks/2026-09/complete',
    tbValidator('json', BatchInputCallbackCompletionBatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/automation/actions/callbacks/2026-09/:callbackId/complete',
    tbValidator('param', Type.Object({ callbackId: Type.String({ examples: [null] }) })),
    tbValidator('json', CallbackCompletionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
