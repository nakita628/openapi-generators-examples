import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const folderLocksHandler = new Hono()
  .get('/folder_locks', sValidator('query', type({ folder_id: 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/folder_locks',
    sValidator(
      'json',
      type({
        'locked_operations?': type({
          move: type('boolean').describe('Whether moving the folder should be locked.'),
          delete: type('boolean').describe('Whether deleting the folder should be locked.'),
        }).describe(
          'The operations to lock for the folder. If `locked_operations` is\nincluded in the request, both `move` and `delete` must also be\nincluded and both set to `true`.',
        ),
        folder: type({
          type: type('string').describe(
            'The content type the lock is being applied to. Only `folder`\nis supported.',
          ),
          id: type('string').describe('The ID of the folder.'),
        }).describe('The folder to apply the lock to.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/folder_locks/:folder_lock_id',
    sValidator('param', type({ folder_lock_id: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
