import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const referralHandler = new Hono().get(
  '/referral/accounts',
  describeRoute({
    description: '',
    operationId: 'Get List of Referral Accounts',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  data: {
                    current_page: 1,
                    data: [
                      {
                        date_referred: 1438260940,
                        percentage_referral: 5,
                        refered_user_id: 24,
                        referral_rule_id: 1,
                      },
                      {
                        date_referred: 1438260989,
                        percentage_referral: 5,
                        refered_user_id: 25,
                        referral_rule_id: 2,
                      },
                      {
                        date_referred: 1438260992,
                        percentage_referral: 5,
                        refered_user_id: 26,
                        referral_rule_id: 3,
                      },
                      {
                        date_referred: 1438260994,
                        percentage_referral: 5,
                        refered_user_id: 27,
                        referral_rule_id: 4,
                      },
                      {
                        date_referred: 1438260997,
                        percentage_referral: 5,
                        refered_user_id: 28,
                        referral_rule_id: 5,
                      },
                    ],
                    from: 1,
                    last_page: 1,
                    next_page_url: null,
                    per_page: 15,
                    prev_page_url: null,
                    to: 5,
                    total: 5,
                  },
                  http_code: 200,
                  response_code: 'SUCCESS',
                  response_msg: 'Here are your referrals.',
                },
              },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get List of Referral Accounts',
    tags: ['Referral Accounts'],
  }),
  (c) => { throw new Error('Not implemented') },
)
