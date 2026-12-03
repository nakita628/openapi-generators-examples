import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AccountResponseSchema } from '../components'

export const accountHandler = new Hono()
  .get(
    '/account',
    describeRoute({
      description:
        'Get settings for your account, such as current space usage, webhooks settings, welcome email content and IP address restrictions.',
      operationId: 'getAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accountName: 'exampleaccount',
                    accountOnboarding: true,
                    allowedIp: null,
                    branding: true,
                    clientId: 1,
                    complexPasswords: false,
                    created: '2019-05-30T20:48:57Z',
                    customDomain: false,
                    customSignature: null,
                    externalDomains: null,
                    maxUsers: 5,
                    modified: '2019-08-27T01:03:41Z',
                    quota: {
                      bandwidthLimit: 9223372036854776000,
                      bandwidthUsed: 0,
                      diskLimit: 107374182400,
                      diskUsed: 4770252339,
                      noticeEnabled: false,
                      noticeThreshold: 90,
                      transactionsLimit: 120000,
                      transactionsNoticeEnabled: false,
                      transactionsNoticeThreshold: 90,
                    },
                    secureOnly: false,
                    showReferralLinks: true,
                    status: 1,
                    userCount: 4,
                    welcomeEmailContent:
                      '"Great news, your new account is ready!\\n\\nFor your records, we\'ve listed information you\'ll use to log in below:\\n\\nFTP Server: [[ftpserver]]\\n\\nUsername (Web and FTP access): [[username]]\\n\\n[[setpassword]]"\n',
                    welcomeEmailSubject: 'ExaVault File Sharing Account',
                  },
                  id: 7,
                  included: [
                    {
                      attributes: {
                        accessTimestamp: '2019-09-06T11:40:29Z',
                        accountId: 2,
                        accountName: 'examplemasteraccount',
                        created: '2019-05-29T20:48:57Z',
                        email: 'user@example.com',
                        expiration: null,
                        firstLogin: false,
                        homeDir: '/',
                        modified: '2019-07-27T01:03:41Z',
                        nickname: 'examplenickname',
                        onboarding: true,
                        permissions: {
                          changePassword: true,
                          delete: true,
                          deleteFormData: true,
                          download: true,
                          list: true,
                          modify: true,
                          notification: true,
                          share: true,
                          upload: true,
                          viewFormData: true,
                        },
                        role: 'master',
                        status: 1,
                        timeZone: 'UTC',
                        username: 'examplemasteruser',
                      },
                      id: 1,
                      relationships: {
                        homeResource: { data: { id: 2554051, type: 'resource' } },
                        ownerAccount: { data: { id: 124437, type: 'account' } },
                      },
                      type: 'user',
                    },
                  ],
                  relationships: { masterUser: { data: { id: 1, type: 'user' } } },
                  type: 'account',
                },
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(AccountResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Get account settings',
      tags: ['Account'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['masterUser'] }),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'ev-api-key': Schema.String.annotate({
            jsonSchemaExamples: ['exampleaccount-zwSuWUZ8S38h33qPS8v0s'],
          }),
          'ev-access-token': Schema.String.annotate({
            jsonSchemaExamples: [
              '19853ef63a0bc348024a9e4cfd4a92520d2dfd04e88d8679fb1ed6bc551593d1',
            ],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account',
    describeRoute({
      description:
        'Update account settings, such as welcome email content, IP address restrictions, webhooks settings and secure password requirements.\n\n**Notes**\n\n- You must have [admin-level access](/docs/account/04-users/00-introduction#managing-user-roles-and-permissions) to change account settings.',
      operationId: 'updateAccount',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: {
                data: {
                  attributes: {
                    accountName: 'exampleaccount',
                    accountOnboarding: true,
                    allowedIp: [],
                    branding: true,
                    brandingSettings: {
                      accountName: 'exampleaccount',
                      companyName: 'Example Company',
                      created: '2021-01-14T11:06:52-08:00',
                      customEmail: 'custom@example.com',
                      logo: 'examplelogo.png',
                      logoExt: 'png',
                      modified: '2021-02-08T10:35:15-08:00',
                      theme: 'default',
                      verifiedDomain: null,
                      verifiedDomainId: null,
                      verifiedDomainValid: false,
                    },
                    clientId: 1,
                    complexPasswords: false,
                    created: '2019-05-30T20:48:57Z',
                    customDomain: false,
                    customSignature: null,
                    externalDomains: null,
                    maxUsers: 5,
                    modified: '2019-08-27T01:03:41Z',
                    quota: {
                      bandwidthLimit: 9223372036854776000,
                      bandwidthUsed: 0,
                      diskLimit: 107374182400,
                      diskUsed: 4770252339,
                      noticeEnabled: true,
                      noticeThreshold: 90,
                      transactionsLimit: 120000,
                      transactionsNoticeEnabled: true,
                      transactionsNoticeThreshold: 80,
                    },
                    secureOnly: false,
                    showReferralLinks: true,
                    status: 1,
                    userCount: 4,
                    welcomeEmailContent:
                      '"Great news, your new account is ready!\\n\\nFor your records, we\'ve listed information you\'ll use to log in below:\\n\\nFTP Server: [[ftpserver]]\\n\\nUsername (Web and FTP access): [[username]]\\n\\n[[setpassword]]"\n',
                    welcomeEmailSubject: 'ExaVault File Sharing Account',
                  },
                  id: 6,
                  relationships: { masterUser: { data: { id: 1, type: 'user' } } },
                  type: 'account',
                },
                included: [],
                responseStatus: 200,
              },
              schema: resolver(Schema.toStandardSchemaV1(AccountResponseSchema)),
            },
          },
          description: 'Successful operation',
        },
      },
      summary: 'Update account settings',
      tags: ['Account'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'ev-api-key': Schema.String, 'ev-access-token': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accountOnboarding: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether extra help popups can be enabled for users in the web file manager.',
              jsonSchemaExamples: [true],
            }),
          ),
          allowedIpRanges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                ipEnd: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                    ),
                  ),
                ),
                ipStart: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/,
                    ),
                  ),
                ),
              }),
            ).annotate({ description: 'IP Address Ranges for restricting account access' }),
          ),
          brandingSettings: Schema.optionalKey(
            Schema.Struct({
              companyName: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Custom company name to include in copyright and title bar.',
                }),
              ),
              customEmail: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
                ).annotate({
                  description: 'Address to use as sender of email messages generated by ExaVault',
                  jsonSchemaExamples: ['custom@example.com'],
                }),
              ),
              theme: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Color scheme for web file manager. Valid options are **default**, **light** and **dark**',
                  jsonSchemaExamples: ['default'],
                }),
              ),
            }),
          ),
          complexPasswords: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether to require complex passwords for all passwords.',
              jsonSchemaExamples: [false],
            }),
          ),
          customSignature: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Signature to be automatically added to the bottom of emails generated by the account.',
            }),
          ),
          emailContent: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Content of welcome email template.',
              jsonSchemaExamples: [
                "Great news, your new account is ready! For your records, we've listed information you'll use to log in below: FTP Server: [[ftpserver]] Username (Web and FTP access): [[username]] [[setpassword]]",
              ],
            }),
          ),
          emailSubject: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Subject line for welcome emails',
              jsonSchemaExamples: ['ExaVault File Sharing Account'],
            }),
          ),
          externalDomain: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Custom address used for web file manager. Not available for all account types.',
            }),
          ),
          quota: Schema.optionalKey(
            Schema.Struct({
              noticeEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the system should email the account owner if the account storage exceeds the noticeThreshold value. Storage notice emails are sent no mo once per day.',
                }),
              ),
              noticeThreshold: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Percent of account storage that would trigger a notice email. Must be a whole number between 70 and 100 (inclusive).',
                }),
              ),
              transactionsNoticeEnabled: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Whether the system should email the account owner if the daily transaction usage exceeds the transactionsNoticeThreshold value. Transaction notice emails are sent no more than once per day.',
                }),
              ),
              transactionsNoticeThreshold: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Percent of daily transaction usage that would trigger a notice email. Must be a whole number between 70 and 100 (inclusive).',
                }),
              ),
            }).annotate({ description: '' }),
          ),
          secureOnly: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether unencrypted FTP connections should be denied for the account.',
              jsonSchemaExamples: [false],
            }),
          ),
          showReferralLinks: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether to display links for others to sign up on share views and invitation emails',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
