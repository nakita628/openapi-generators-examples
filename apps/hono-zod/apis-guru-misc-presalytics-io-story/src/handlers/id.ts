import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        include_relationships: z.stringbool().exactOptional(),
        include_outline: z.stringbool().exactOptional(),
        full: z.stringbool().exactOptional(),
        refresh_cache: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:id',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ include_outline: z.stringbool().exactOptional() })),
    sValidator('json', StorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/:id', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/:id/analytics', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/:id/collaborators', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:id/collaborators',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', AddNewCollaboratorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/collaborators/authorize/:story_collaborator_userid/:permissiontype',
    sValidator(
      'param',
      z.object({ id: z.uuid(), story_collaborator_userid: z.uuid(), permissiontype: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/collaborators/inactive',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ModifyInactiveCollaboratorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/collaborators/:story_collaborator_userid',
    sValidator('param', z.object({ id: z.uuid(), story_collaborator_userid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:id/collaborators/:story_collaborator_userid',
    sValidator('param', z.object({ id: z.uuid(), story_collaborator_userid: z.uuid() })),
    sValidator('json', StoryCollaboratorSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:id/collaborators/:story_collaborator_userid',
    sValidator('param', z.object({ id: z.uuid(), story_collaborator_userid: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:id/events', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:id/events',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', ManageEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/file',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator(
      'query',
      z.object({
        replace_existing: z.stringbool().exactOptional(),
        obsolete_id: z.uuid().exactOptional(),
        include_outline: z.stringbool().exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z
        .object({
          file: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.file()),
            )
            .exactOptional(),
        })
        .meta({ description: 'A pptx or xlsx object from which to start creation of a story' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/:id/file/:ooxml_automation_id',
    sValidator('param', z.object({ id: z.uuid(), ooxml_automation_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:id/file/:ooxml_automation_id',
    sValidator('param', z.object({ id: z.uuid(), ooxml_automation_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:id/messages', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:id/messages',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:id/outline', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/:id/outline',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', z.string()),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:id/public/', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get('/:id/reveal', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:id/sessions',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('query', z.object({ include_relationships: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:id/sessions',
    sValidator('param', z.object({ id: z.uuid() })),
    sValidator('json', CreateSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/:id/status', sValidator('param', z.object({ id: z.uuid() })), (c) => { throw new Error('Not implemented') })
