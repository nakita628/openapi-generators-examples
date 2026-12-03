import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const usergroupsUpdateHandler = new Hono().post(
  '/usergroups.update',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      channels: z
        .string()
        .meta({
          description:
            'A comma separated string of encoded channel IDs for which the User Group uses as a default.',
        })
        .exactOptional(),
      description: z
        .string()
        .meta({ description: 'A short description of the User Group.' })
        .exactOptional(),
      handle: z
        .string()
        .meta({
          description: 'A mention handle. Must be unique among channels, users and User Groups.',
        })
        .exactOptional(),
      include_count: z
        .stringbool()
        .meta({ description: 'Include the number of users in the User Group.' })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'A name for the User Group. Must be unique among User Groups.' })
        .exactOptional(),
      usergroup: z.string().meta({ description: 'The encoded ID of the User Group to update.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
