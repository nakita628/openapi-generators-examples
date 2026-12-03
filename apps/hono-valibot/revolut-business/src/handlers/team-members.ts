import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const teamMembersHandler = new Hono()
  .get(
    '/team-members',
    sValidator(
      'query',
      v.object({
        created_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          'the date-time at which the request is made',
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team-members',
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        email: v.pipe(
          v.pipe(v.string(), v.email()),
          v.description('The email address of the invited member.'),
        ),
        role_id: v.pipe(
          v.string(),
          v.description(
            'The ID of the [role](https://developer.revolut.com/docs/api/business#get-roles) to assign to the new member.',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/team-members/:team_member_id',
    sValidator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/team-members/:team_member_id',
    sValidator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/team-members/:team_member_id/department',
    sValidator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        department_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the department to assign to the team member.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/team-members/:team_member_id/department',
    sValidator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/team-members/:team_member_id/manager',
    sValidator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        manager_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('The ID of the manager to assign to the team member.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/team-members/:team_member_id/manager',
    sValidator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/team-members/:team_member_id/role',
    sValidator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    sValidator(
      'json',
      v.object({
        role_id: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(40)),
          v.description(
            'The ID of the role to assign to the team member.\n\nFor default roles (such as `Owner`, `Admin`, `Member`), the ID is the same as the role name.\nFor custom roles, use the UUID returned by the [`GET /roles` operation](#get-roles).',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team-members/:team_member_id/suspend',
    sValidator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/team-members/:team_member_id/unsuspend',
    sValidator(
      'param',
      v.object({
        team_member_id: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['76969b71-a123-42dc-b874-a34688d7bba4'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        authorization: v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
        ),
        'revolut-api-timestamp': v.optional(
          v.pipe(v.string(), v.metadata({ examples: ['1783616701644'] })),
        ),
        'revolut-api-signature': v.optional(
          v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
