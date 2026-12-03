import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const folderLocksHandler = new Hono()
  .get('/folder_locks', tbValidator('query', Type.Object({ folder_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/folder_locks',
    tbValidator(
      'json',
      Type.Object({
        locked_operations: Type.Optional(
          Type.Object(
            {
              move: Type.Boolean({
                description: 'Whether moving the folder should be locked.',
                examples: [true],
              }),
              delete: Type.Boolean({
                description: 'Whether deleting the folder should be locked.',
                examples: [true],
              }),
            },
            {
              description:
                'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
            },
          ),
        ),
        folder: Type.Object(
          {
            type: Type.String({
              description:
                'The content type the lock is being applied to. Only `folder`\nis supported.',
              examples: ['folder'],
            }),
            id: Type.String({ description: 'The ID of the folder.', examples: ['1234567890'] }),
          },
          { description: 'The folder to apply the lock to.' },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folder_locks/:folder_lock_id',
    tbValidator('param', Type.Object({ folder_lock_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
