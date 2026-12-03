import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const termsOfServicesHandler = new Hono()
  .get(
    '/terms_of_services',
    sValidator('query', v.partial(v.object({ tos_type: v.picklist(['external', 'managed']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/terms_of_services',
    sValidator(
      'json',
      v.object({
        status: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('Whether this terms of service is active.'),
          v.metadata({ examples: ['enabled'] }),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
          ),
          v.metadata({ examples: ['By collaborating on this file you are accepting...'] }),
        ),
        tos_type: v.optional(
          v.pipe(
            v.picklist(['external', 'managed']),
            v.description('The type of user to set the terms of\nservice for.'),
            v.metadata({ examples: ['managed'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/terms_of_services/:terms_of_service_id',
    sValidator('param', v.object({ terms_of_service_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/terms_of_services/:terms_of_service_id',
    sValidator('param', v.object({ terms_of_service_id: v.string() })),
    sValidator(
      'json',
      v.object({
        status: v.pipe(
          v.picklist(['enabled', 'disabled']),
          v.description('Whether this terms of service is active.'),
          v.metadata({ examples: ['enabled'] }),
        ),
        text: v.pipe(
          v.string(),
          v.description(
            'The terms of service text to display to users.\n\nThe text can be set to empty if the `status` is set to `disabled`.',
          ),
          v.metadata({ examples: ['By collaborating on this file you are accepting...'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
