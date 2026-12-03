import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const adminTeamsSettingsSetDescriptionHandler = new Hono().post(
  '/admin.teams.settings.setDescription',
  sValidator('header', z.object({ token: z.string() })),
  sValidator(
    'form',
    z.object({
      description: z.string().meta({ description: 'The new description for the workspace.' }),
      team_id: z.string().meta({ description: 'ID for the workspace to set the description for.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
