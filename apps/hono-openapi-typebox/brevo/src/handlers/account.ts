import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelResponse } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const accountHandler = new Hono().get(
  '/account',
  describeRoute({
    operationId: 'getAccount',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  organization_id: '5fa2b8c123456789abcdef01',
                  user_id: 1234567,
                  enterprise: false,
                  address: {
                    city: 'New York',
                    country: 'United States',
                    street: '456 Business Ave',
                    zipCode: '10001',
                  },
                  companyName: 'Acme Marketing Corp',
                  email: 'michael.davis@example.com',
                  firstName: 'Michael',
                  lastName: 'Davis',
                  marketingAutomation: { enabled: true, key: 'ma8k2x9v4h7p3d6f1c5e8b2a' },
                  plan: [
                    { credits: 250, creditsType: 'sendLimit', type: 'free' },
                    { credits: 15, creditsType: 'sendLimit', type: 'sms' },
                  ],
                  planVerticals: [
                    {
                      planCategory: 'Marketing',
                      planType: 'free',
                      name: 'Free',
                      status: 'active',
                      startDate: '1751234567',
                      endDate: '1753826567',
                      users: { purchasedSeats: '1', usedSeats: '1' },
                      credits: '250',
                    },
                    {
                      planCategory: 'Chat',
                      planType: 'free',
                      name: 'Free',
                      status: 'active',
                      startDate: '1735678901',
                      endDate: '1767214901',
                      users: { purchasedSeats: '1', usedSeats: '1' },
                    },
                    {
                      planCategory: 'CRM',
                      planType: 'free',
                      name: 'Free',
                      status: 'active',
                      startDate: '1735678900',
                      endDate: '1767214900',
                      users: { purchasedSeats: '1', usedSeats: '1' },
                    },
                  ],
                  relay: {
                    data: {
                      port: 587,
                      relay: 'smtp-relay.brevo.com',
                      userName: 'michael.davis@example.com',
                    },
                    enabled: true,
                  },
                },
              },
            },
            schema: resolver(
              toStandardSchemaV1(
                Type.Intersect([
                  Type.Intersect([
                    Type.Object({
                      organization_id: Type.String({
                        description: 'Unique identifier for the organization',
                        examples: ['5fa2b8c123456789abcdef01'],
                      }),
                      user_id: Type.Integer({
                        description: 'Unique identifier for the user',
                        examples: [1234567],
                      }),
                      enterprise: Type.Boolean({
                        description: 'Indicates if the account has enterprise features',
                        examples: [false],
                      }),
                      companyName: Type.String({
                        description: 'Name of the company',
                        examples: ['Acme Marketing Corp'],
                      }),
                      email: Type.String({
                        format: 'email',
                        description: 'Login Email',
                        examples: ['michael.davis@example.com'],
                      }),
                      firstName: Type.String({ description: 'First Name', examples: ['Michael'] }),
                      lastName: Type.String({ description: 'Last Name', examples: ['Davis'] }),
                    }),
                    Type.Object({
                      address: Type.Optional(
                        Type.Object(
                          {
                            city: Type.String({
                              description: 'City information',
                              examples: ['New York'],
                            }),
                            country: Type.String({
                              description: 'Country information',
                              examples: ['United States'],
                            }),
                            street: Type.String({
                              description: 'Street information',
                              examples: ['456 Business Ave'],
                            }),
                            zipCode: Type.String({
                              description: 'Zip Code information',
                              examples: ['10001'],
                            }),
                          },
                          { description: 'Address informations' },
                        ),
                      ),
                    }),
                  ]),
                  Type.Object({
                    marketingAutomation: Type.Optional(
                      Type.Object({
                        enabled: Type.Boolean({
                          description:
                            'Status of Marketing Automation Plateform activation\nfor your account (true=enabled, false=disabled)',
                          examples: [false],
                        }),
                        key: Type.Optional(
                          Type.String({
                            description: 'Marketing Automation Tracker ID',
                            examples: ['ma8k2x9v4h7p3d6f1c5e8b2a'],
                          }),
                        ),
                      }),
                    ),
                    plan: Type.Array(
                      Type.Object({
                        credits: Type.Number({
                          description: 'Remaining credits of the user',
                          examples: [250],
                        }),
                        creditsType: Type.Literal('sendLimit', {
                          description:
                            'This is the type of the credit, "Send Limit" is one\nof the possible types of credit of a user. "Send\nLimit" implies the total number of emails you can\nsend to the subscribers in your account.',
                          examples: ['sendLimit'],
                        }),
                        endDate: Type.Optional(
                          Type.String({
                            description:
                              'Date of the period from which the plan will end\n(Unix timestamp format)',
                            examples: ['1753826567'],
                          }),
                        ),
                        startDate: Type.Optional(
                          Type.String({
                            description:
                              'Date of the period from which the plan will start\n(Unix timestamp format)',
                            examples: ['1751234567'],
                          }),
                        ),
                        type: Type.Union(
                          [
                            Type.Literal('payAsYouGo'),
                            Type.Literal('free'),
                            Type.Literal('subscription'),
                            Type.Literal('sms'),
                          ],
                          {
                            description: 'Displays the plan type of the user',
                            examples: ['subscription'],
                          },
                        ),
                      }),
                      { description: 'Information about your plans and credits' },
                    ),
                    planVerticals: Type.Optional(
                      Type.Array(
                        Type.Object({
                          planCategory: Type.Union(
                            [Type.Literal('Marketing'), Type.Literal('Chat'), Type.Literal('CRM')],
                            { description: 'Category of the plan', examples: ['Marketing'] },
                          ),
                          planType: Type.String({
                            description: 'Type of plan within the category',
                            examples: ['free'],
                          }),
                          name: Type.String({
                            description: 'Name of the plan',
                            examples: ['Free'],
                          }),
                          status: Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
                            description: 'Current status of the plan',
                            examples: ['active'],
                          }),
                          startDate: Type.Optional(
                            Type.String({
                              description: 'Plan start date (Unix timestamp)',
                              examples: ['1751234567'],
                            }),
                          ),
                          endDate: Type.Optional(
                            Type.String({
                              description: 'Plan end date (Unix timestamp)',
                              examples: ['1753826567'],
                            }),
                          ),
                          users: Type.Optional(
                            Type.Object(
                              {
                                purchasedSeats: Type.String({
                                  description: 'Number of purchased user seats',
                                  examples: ['1'],
                                }),
                                usedSeats: Type.String({
                                  description: 'Number of used user seats',
                                  examples: ['1'],
                                }),
                              },
                              { description: 'User seat information for the plan' },
                            ),
                          ),
                          credits: Type.Optional(
                            Type.String({
                              description:
                                'Credits allocated for this plan category (optional, may not be present for all plan categories)',
                              examples: ['250'],
                            }),
                          ),
                        }),
                        { description: 'Detailed information about different plan categories' },
                      ),
                    ),
                    relay: Type.Object(
                      {
                        data: Type.Object(
                          {
                            port: Type.Integer({
                              description: 'Port used for SMTP Relay',
                              examples: [587],
                            }),
                            relay: Type.String({
                              description: 'URL of the SMTP Relay',
                              examples: ['smtp-relay.brevo.com'],
                            }),
                            userName: Type.String({
                              format: 'email',
                              description: 'Email to use as login on transactional platform',
                              examples: ['michael.davis@example.com'],
                            }),
                          },
                          { description: 'Data regarding the transactional email account' },
                        ),
                        enabled: Type.Boolean({
                          description:
                            'Status of your transactional email Account\n(true=Enabled, false=Disabled)',
                          examples: [true],
                        }),
                      },
                      { description: 'Information about your transactional email account' },
                    ),
                  }),
                ]),
              ),
            ),
          },
        },
        description: 'Account information retrieved successfully',
      },
      '400': ErrorModelResponse,
    },
    summary: 'Get account details',
    description:
      'Retrieves details of your Brevo account.\n\n**Use this to:**\n- Get account information (email, name, company, address)\n- Check plan details (type, credits, expiration)\n- Get relay information (for transactional emails)\n- Check Marketing Automation status\n- Access organization and user identifiers\n\n**Key information returned:**\n- Complete account details (organization ID, user ID, company information)\n- Address and contact information\n- Plan configurations and credit allocations across different verticals\n- Marketing Automation settings and tracker key (when enabled)\n- SMTP relay configuration for transactional emails\n- Enterprise features availability status\n\n**Important considerations:**\n- Provides comprehensive account overview for billing and configuration management\n- Essential for understanding current plan limitations and feature availability\n- Marketing Automation key is only returned when Marketing Automation is enabled on the account\n- Plan verticals show detailed breakdown across Marketing, Chat, and CRM categories (only returned when plan verticals are available)\n- Relay configuration crucial for transactional email setup and deliverability\n- Enterprise status determines access to advanced features and sub-account management\n',
    tags: ['Account'],
  }),
  (c) => { throw new Error('Not implemented') },
)
