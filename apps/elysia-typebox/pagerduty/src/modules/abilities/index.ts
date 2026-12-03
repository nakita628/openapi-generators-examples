import { Elysia, t } from 'elysia'
import { AbilitiesModel } from './model'

export const abilities = new Elysia()
  .get('/abilities', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: AbilitiesModel.listAbilitiesHeaders,
    response: {
      200: AbilitiesModel.listAbilitiesResponse200,
      401: AbilitiesModel.listAbilitiesResponse401,
      403: AbilitiesModel.listAbilitiesResponse403,
      429: AbilitiesModel.listAbilitiesResponse429,
    },
    detail: {
      tags: ['Abilities'],
      summary: 'List abilities',
      description:
        'List all of your account\'s abilities, by name.\n\n"Abilities" describes your account\'s capabilities by feature name. For example `"teams"`.\n\nAn ability may be available to your account based on things like your pricing plan or account state.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#abilities)\n\nScoped OAuth requires: `abilities.read`\n',
      operationId: 'listAbilities',
    },
  })
  .get('/abilities/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AbilitiesModel.getAbilityParams,
    headers: AbilitiesModel.getAbilityHeaders,
    response: {
      204: t.Void(),
      401: AbilitiesModel.getAbilityResponse401,
      402: AbilitiesModel.getAbilityResponse402,
      403: AbilitiesModel.getAbilityResponse403,
      404: AbilitiesModel.getAbilityResponse404,
      429: AbilitiesModel.getAbilityResponse429,
    },
    detail: {
      tags: ['Abilities'],
      summary: 'Test an ability',
      description:
        'Test whether your account has a given ability.\n\n"Abilities" describes your account\'s capabilities by feature name. For example `"teams"`.\n\nAn ability may be available to your account based on things like your pricing plan or account state.\n\nFor more information see the [API Concepts Document](../../api-reference/a47605517c19a-api-concepts#abilities)\n\nScoped OAuth requires: `abilities.read`\n',
      operationId: 'getAbility',
    },
  })
