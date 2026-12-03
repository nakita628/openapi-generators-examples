import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const businessGroupsHandler = new Hono()
  .get(
    '/business-groups',
    sValidator(
      'query',
      v.partial(v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Dupond'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups',
    sValidator(
      'json',
      v.partial(
        v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/business-groups',
    sValidator(
      'json',
      v.partial(
        v.object({ Name: v.pipe(v.string(), v.metadata({ examples: ['Client Durand'] })) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/all',
    sValidator('query', v.partial(v.object({ Name: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business-groups/:id/spaces',
    sValidator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          Type: v.pipe(
            v.picklist(['private', 'enterprise', 'company', 'association']),
            v.metadata({ examples: ['private'] }),
          ),
          RegistrationNumber: v.pipe(v.string(), v.metadata({ examples: ['12345'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business-groups/:id/spaces/:spaceId',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/guest-in-space',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Groups: v.pipe(
            v.union([v.literal('tax'), v.literal('wealth management'), v.literal('legal')]),
            v.metadata({ examples: [['tax', 'legal']] }),
          ),
          Role: v.pipe(
            v.picklist(['collaborator', 'manager']),
            v.metadata({ examples: ['collaborator'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business-groups/:id/spaces/:spaceId/legal-entities/:personId/customers/:folderId/spaces',
    sValidator(
      'param',
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        spaceId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        personId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
        folderId: v.pipe(v.string(), v.metadata({ examples: ['P18784'] })),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          Logo: v.partial(
            v.object({
              Content64Encoded: v.pipe(v.string(), v.metadata({ examples: ['NIFHAZFA07GA='] })),
              Name: v.pipe(v.string(), v.metadata({ examples: ['toto.png'] })),
            }),
          ),
          Name: v.pipe(v.string(), v.metadata({ examples: ['Mon Entreprise'] })),
          TemplateSpaceId: v.pipe(v.string(), v.metadata({ examples: ['PKOJOFOFKAOKF'] })),
          Type: v.pipe(
            v.picklist(['enterprise', 'company', 'association']),
            v.metadata({ examples: ['company'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
