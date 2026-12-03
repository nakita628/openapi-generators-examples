import { Elysia } from 'elysia'
import { AccountModel } from './model'

export const account = new Elysia().get('/account', () => { throw new Error('Not implemented') }, {
  response: { 200: AccountModel.accountGetResponse200 },
  detail: {
    tags: [],
    summary: 'Get the authenticated account',
    description:
      'Returns information about the user or organization associated with the provided API token.\n\nExample cURL request:\n\n```console\ncurl -s \\\n  -H "Authorization: Bearer $REPLICATE_API_TOKEN" \\\n  https://api.replicate.com/v1/account\n```\n\nThe response will be a JSON object describing the account:\n\n```json\n{\n  "type": "organization",\n  "username": "acme",\n  "name": "Acme Corp, Inc.",\n  "github_url": "https://github.com/acme",\n}\n```\n',
    operationId: 'account.get',
  },
})
