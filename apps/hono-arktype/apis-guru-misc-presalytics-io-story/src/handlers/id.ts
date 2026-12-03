import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AddNewCollaboratorRequestSchema,
  CreateSessionRequestSchema,
  ManageEventSchema,
  ModifyInactiveCollaboratorSchema,
  StorySchema,
  StoryCollaboratorSchema,
} from '../components'

export const idHandler = new Hono()
  .get(
    '/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include_relationships?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'full?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'refresh_cache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', StorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:id', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/:id/analytics', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/:id/collaborators', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:id/collaborators',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', AddNewCollaboratorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/collaborators/authorize/:story_collaborator_userid/:permissiontype',
    sValidator(
      'param',
      type({
        id: 'string.uuid',
        story_collaborator_userid: 'string.uuid',
        permissiontype: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/collaborators/inactive',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ModifyInactiveCollaboratorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/collaborators/:story_collaborator_userid',
    sValidator('param', type({ id: 'string.uuid', story_collaborator_userid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:id/collaborators/:story_collaborator_userid',
    sValidator('param', type({ id: 'string.uuid', story_collaborator_userid: 'string.uuid' })),
    sValidator('json', StoryCollaboratorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:id/collaborators/:story_collaborator_userid',
    sValidator('param', type({ id: 'string.uuid', story_collaborator_userid: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:id/events', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:id/events',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', ManageEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/file',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'replace_existing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'obsolete_id?': 'string.uuid',
        'include_outline?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'form',
      type({
        'file?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('File[]'),
      }).describe('A pptx or xlsx object from which to start creation of a story'),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/file/:ooxml_automation_id',
    sValidator('param', type({ id: 'string.uuid', ooxml_automation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:id/file/:ooxml_automation_id',
    sValidator('param', type({ id: 'string.uuid', ooxml_automation_id: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:id/messages', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:id/messages',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:id/outline', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:id/outline',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', type('string')),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:id/public/', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get('/:id/reveal', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:id/sessions',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'query',
      type({
        'include_relationships?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/sessions',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator('json', CreateSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:id/status', sValidator('param', type({ id: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
