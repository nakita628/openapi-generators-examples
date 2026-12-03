import { Elysia } from 'elysia'
import { ErrorSchema, MacroSchema, MacroListSchema } from '../../components/schemas'
import { MacrosModel } from './model'

export const macros = new Elysia()
  .model({ Error: ErrorSchema, Macro: MacroSchema, MacroList: MacroListSchema })
  .get('/macros/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MacrosModel.getMacroParams,
    headers: MacrosModel.getMacroHeaders,
    response: { 200: 'Macro', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Macros'],
      summary: 'Retrieve a macro',
      description:
        'You can fetch a single macro (saved reply) by its ID. The macro will only be returned if it is visible to the authenticated user based on its visibility settings.\n\n**Visibility Rules**\n\nA macro is returned based on its `visible_to` setting:\n- `everyone`: Always visible to all team members\n- `specific_teams`: Only visible if the authenticated user belongs to one of the teams specified in `visible_to_team_ids`\n\nIf a macro exists but is not visible to the authenticated user, a 404 error is returned.\n\n**Placeholder Transformation**\n\nThe API transforms Intercom placeholders to a more standard XML-like format in the `body` field:\n- From: `{{user.name | fallback: \'there\'}}`\n- To: `<attribute key="user.name" default="there"/>`\n\nDefault values in placeholders are HTML-escaped for security.\n',
      operationId: 'getMacro',
    },
  })
  .get('/macros', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: MacrosModel.listMacrosQuery,
    headers: MacrosModel.listMacrosHeaders,
    response: { 200: 'MacroList', 400: 'Error', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Macros'],
      summary: 'List all macros',
      description:
        'You can fetch a list of all macros (saved replies) in your workspace for use in automating responses.\n\nThe macros are returned in descending order by updated_at.\n\n**Pagination**\n\nThis endpoint uses cursor-based pagination via the `starting_after` parameter. The cursor is a Base64-encoded JSON array containing `[updated_at, id]` of the last item from the previous page.\n\n**Placeholder Transformation**\n\nThe API transforms Intercom placeholders to a more standard XML-like format:\n- From: `{{user.name | fallback: \'there\'}}`\n- To: `<attribute key="user.name" default="there"/>`\n',
      operationId: 'listMacros',
    },
  })
