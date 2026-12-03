import { Elysia } from 'elysia'
import { CommonModelsCoreSystemSchema } from '../../components/schemas'
import { UsersystemoverridesModel } from './model'

export const usersystemoverrides = new Elysia()
  .model({ CommonModelsCoreSystem: CommonModelsCoreSystemSchema })
  .get('/UserSystemOverrides', () => { throw new Error('Not implemented') }, {
    response: { 200: UsersystemoverridesModel.GetUserSystemOverridesResponse200 },
    detail: {
      tags: [''],
      description:
        'Get the user-specific system overrides that should be respected alongside common systems.',
      operationId: '.GetUserSystemOverrides',
    },
  })
