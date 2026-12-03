import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminTeamsSettingsSetNameHandler = new Hono().post(
  '/admin.teams.settings.setName',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      name: z.string().meta({ description: 'The new name of the workspace.' }),
      team_id: z.string().meta({ description: 'ID for the workspace to set the name for.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
