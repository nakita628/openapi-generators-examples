import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const folderLocksHandler = new Hono()
  .get('/folder_locks', sValidator('query', v.object({ folder_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/folder_locks',
    sValidator(
      'json',
      v.object({
        locked_operations: v.optional(
          v.pipe(
            v.object({
              move: v.pipe(
                v.boolean(),
                v.description('Whether moving the folder should be locked.'),
                v.metadata({ examples: [true] }),
              ),
              delete: v.pipe(
                v.boolean(),
                v.description('Whether deleting the folder should be locked.'),
                v.metadata({ examples: [true] }),
              ),
            }),
            v.description(
              'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
            ),
          ),
        ),
        folder: v.pipe(
          v.object({
            type: v.pipe(
              v.string(),
              v.description(
                'The content type the lock is being applied to. Only `folder`\nis supported.',
              ),
              v.metadata({ examples: ['folder'] }),
            ),
            id: v.pipe(
              v.string(),
              v.description('The ID of the folder.'),
              v.metadata({ examples: ['1234567890'] }),
            ),
          }),
          v.description('The folder to apply the lock to.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folder_locks/:folder_lock_id',
    sValidator('param', v.object({ folder_lock_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
