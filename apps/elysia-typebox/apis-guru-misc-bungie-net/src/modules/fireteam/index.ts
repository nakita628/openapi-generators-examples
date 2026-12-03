import { Elysia, t } from 'elysia'
import { FireteamModel } from './model'

export const fireteam = new Elysia()
  .get('/Fireteam/Clan/:groupId/ActiveCount', ({ params }) => { throw new Error('Not implemented') }, {
    params: FireteamModel.FireteamGetActivePrivateClanFireteamCountParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Fireteam'],
      description:
        'Gets a count of all active non-public fireteams for the specified clan. Maximum value returned is 25.',
      operationId: 'Fireteam.GetActivePrivateClanFireteamCount',
      security: [{ oauth2: ['ReadGroups'] }],
    },
  })
  .get(
    '/Fireteam/Clan/:groupId/Available/:platform/:activityType/:dateRange/:slotFilter/:publicOnly/:page',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: FireteamModel.FireteamGetAvailableClanFireteamsParams,
      query: FireteamModel.FireteamGetAvailableClanFireteamsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Fireteam'],
        description:
          "Gets a listing of all of this clan's fireteams that are have available slots. Caller is not checked for join criteria so caching is maximized.",
        operationId: 'Fireteam.GetAvailableClanFireteams',
        security: [{ oauth2: ['ReadGroups'] }],
      },
    },
  )
  .get('/Fireteam/Clan/:groupId/My/:platform/:includeClosed/:page', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: FireteamModel.FireteamGetMyClanFireteamsParams,
    query: FireteamModel.FireteamGetMyClanFireteamsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['Fireteam'],
      description:
        'Gets a listing of all fireteams that caller is an applicant, a member, or an alternate of.',
      operationId: 'Fireteam.GetMyClanFireteams',
      security: [{ oauth2: ['ReadGroups'] }],
    },
  })
  .get('/Fireteam/Clan/:groupId/Summary/:fireteamId', ({ params }) => { throw new Error('Not implemented') }, {
    params: FireteamModel.FireteamGetClanFireteamParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['Fireteam'],
      description: 'Gets a specific fireteam.',
      operationId: 'Fireteam.GetClanFireteam',
      security: [{ oauth2: ['ReadGroups'] }],
    },
  })
  .get(
    '/Fireteam/Search/Available/:platform/:activityType/:dateRange/:slotFilter/:page',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: FireteamModel.FireteamSearchPublicAvailableClanFireteamsParams,
      query: FireteamModel.FireteamSearchPublicAvailableClanFireteamsQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['Fireteam'],
        description:
          'Gets a listing of all public fireteams starting now with open slots. Caller is not checked for join criteria so caching is maximized.',
        operationId: 'Fireteam.SearchPublicAvailableClanFireteams',
        security: [{ oauth2: ['ReadGroups'] }],
      },
    },
  )
