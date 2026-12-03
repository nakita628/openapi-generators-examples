import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import * as z from 'zod'
import { ErrorModelResponse } from '../components'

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
              z.intersection(
                z.intersection(
                  z.object({
                    organization_id: z
                      .string()
                      .meta({
                        description: 'Unique identifier for the organization',
                        examples: ['5fa2b8c123456789abcdef01'],
                      }),
                    user_id: z
                      .int()
                      .meta({ description: 'Unique identifier for the user', examples: [1234567] }),
                    enterprise: z
                      .boolean()
                      .meta({
                        description: 'Indicates if the account has enterprise features',
                        examples: [false],
                      }),
                    companyName: z
                      .string()
                      .meta({
                        description: 'Name of the company',
                        examples: ['Acme Marketing Corp'],
                      }),
                    email: z
                      .email()
                      .meta({
                        description: 'Login Email',
                        examples: ['michael.davis@example.com'],
                      }),
                    firstName: z
                      .string()
                      .meta({ description: 'First Name', examples: ['Michael'] }),
                    lastName: z.string().meta({ description: 'Last Name', examples: ['Davis'] }),
                  }),
                  z.object({
                    address: z
                      .object({
                        city: z
                          .string()
                          .meta({ description: 'City information', examples: ['New York'] }),
                        country: z
                          .string()
                          .meta({
                            description: 'Country information',
                            examples: ['United States'],
                          }),
                        street: z
                          .string()
                          .meta({
                            description: 'Street information',
                            examples: ['456 Business Ave'],
                          }),
                        zipCode: z
                          .string()
                          .meta({ description: 'Zip Code information', examples: ['10001'] }),
                      })
                      .meta({ description: 'Address informations' })
                      .exactOptional(),
                  }),
                ),
                z.object({
                  marketingAutomation: z
                    .object({
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            'Status of Marketing Automation Plateform activation\nfor your account (true=enabled, false=disabled)',
                          examples: [false],
                        }),
                      key: z
                        .string()
                        .meta({
                          description: 'Marketing Automation Tracker ID',
                          examples: ['ma8k2x9v4h7p3d6f1c5e8b2a'],
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  plan: z
                    .array(
                      z.object({
                        credits: z
                          .float32()
                          .meta({ description: 'Remaining credits of the user', examples: [250] }),
                        creditsType: z
                          .literal('sendLimit')
                          .meta({
                            description:
                              'This is the type of the credit, "Send Limit" is one\nof the possible types of credit of a user. "Send\nLimit" implies the total number of emails you can\nsend to the subscribers in your account.',
                            examples: ['sendLimit'],
                          }),
                        endDate: z
                          .string()
                          .meta({
                            description:
                              'Date of the period from which the plan will end\n(Unix timestamp format)',
                            examples: ['1753826567'],
                          })
                          .exactOptional(),
                        startDate: z
                          .string()
                          .meta({
                            description:
                              'Date of the period from which the plan will start\n(Unix timestamp format)',
                            examples: ['1751234567'],
                          })
                          .exactOptional(),
                        type: z
                          .enum(['payAsYouGo', 'free', 'subscription', 'sms'])
                          .meta({
                            description: 'Displays the plan type of the user',
                            examples: ['subscription'],
                          }),
                      }),
                    )
                    .meta({ description: 'Information about your plans and credits' }),
                  planVerticals: z
                    .array(
                      z.object({
                        planCategory: z
                          .enum(['Marketing', 'Chat', 'CRM'])
                          .meta({ description: 'Category of the plan', examples: ['Marketing'] }),
                        planType: z
                          .string()
                          .meta({
                            description: 'Type of plan within the category',
                            examples: ['free'],
                          }),
                        name: z
                          .string()
                          .meta({ description: 'Name of the plan', examples: ['Free'] }),
                        status: z
                          .enum(['active', 'inactive'])
                          .meta({
                            description: 'Current status of the plan',
                            examples: ['active'],
                          }),
                        startDate: z
                          .string()
                          .meta({
                            description: 'Plan start date (Unix timestamp)',
                            examples: ['1751234567'],
                          })
                          .exactOptional(),
                        endDate: z
                          .string()
                          .meta({
                            description: 'Plan end date (Unix timestamp)',
                            examples: ['1753826567'],
                          })
                          .exactOptional(),
                        users: z
                          .object({
                            purchasedSeats: z
                              .string()
                              .meta({
                                description: 'Number of purchased user seats',
                                examples: ['1'],
                              }),
                            usedSeats: z
                              .string()
                              .meta({ description: 'Number of used user seats', examples: ['1'] }),
                          })
                          .meta({ description: 'User seat information for the plan' })
                          .exactOptional(),
                        credits: z
                          .string()
                          .meta({
                            description:
                              'Credits allocated for this plan category (optional, may not be present for all plan categories)',
                            examples: ['250'],
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'Detailed information about different plan categories' })
                    .exactOptional(),
                  relay: z
                    .object({
                      data: z
                        .object({
                          port: z
                            .int()
                            .meta({ description: 'Port used for SMTP Relay', examples: [587] }),
                          relay: z
                            .string()
                            .meta({
                              description: 'URL of the SMTP Relay',
                              examples: ['smtp-relay.brevo.com'],
                            }),
                          userName: z
                            .email()
                            .meta({
                              description: 'Email to use as login on transactional platform',
                              examples: ['michael.davis@example.com'],
                            }),
                        })
                        .meta({ description: 'Data regarding the transactional email account' }),
                      enabled: z
                        .boolean()
                        .meta({
                          description:
                            'Status of your transactional email Account\n(true=Enabled, false=Disabled)',
                          examples: [true],
                        }),
                    })
                    .meta({ description: 'Information about your transactional email account' }),
                }),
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
