import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const orgsHandler = new Hono().get(
  '/orgs',
  describeRoute({
    description: '',
    operationId: 'List all the organizations a user belongs to',
    responses: {
      '200': {
        content: {
          'application/json; charset=utf-8': {
            examples: {
              response: {
                value: {
                  orgs: [
                    {
                      group: null,
                      id: '689ce7f9-7943-4a71-b704-2ba575f01089',
                      name: 'defaultOrg',
                      slug: 'default-org',
                      url: 'https://api.snyk.io/org/default-org',
                    },
                    {
                      group: { id: 'a060a49f-636e-480f-9e14-38e773b2a97f', name: 'ACME Inc.' },
                      id: 'a04d9cbd-ae6e-44af-b573-0556b0ad4bd2',
                      name: 'My Other Org',
                      slug: 'my-other-org',
                      url: 'https://api.snyk.io/org/my-other-org',
                    },
                  ],
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'List all the organizations a user belongs to',
    tags: ['Organizations'],
  }),
  (c) => { throw new Error('Not implemented') },
)
