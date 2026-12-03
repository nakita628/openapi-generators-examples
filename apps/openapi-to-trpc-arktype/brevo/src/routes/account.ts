import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const accountRouter = t.router({
  getAccount: t.procedure
    .output(
      type(
        type(
          type({
            organization_id: type('string').describe('Unique identifier for the organization'),
            user_id: type('number.integer').describe('Unique identifier for the user'),
            enterprise: type('boolean').describe(
              'Indicates if the account has enterprise features',
            ),
            companyName: type('string').describe('Name of the company'),
            email: type('string.email').describe('Login Email'),
            firstName: type('string').describe('First Name'),
            lastName: type('string').describe('Last Name'),
          }),
        ).and(
          type({
            'address?': type({
              city: type('string').describe('City information'),
              country: type('string').describe('Country information'),
              street: type('string').describe('Street information'),
              zipCode: type('string').describe('Zip Code information'),
            }).describe('Address informations'),
          }),
        ),
      ).and(
        type({
          'marketingAutomation?': type({
            enabled: type('boolean').describe(
              'Status of Marketing Automation Plateform activation\nfor your account (true=enabled, false=disabled)',
            ),
            'key?': type('string').describe('Marketing Automation Tracker ID'),
          }),
          plan: type(
            type({
              credits: type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .describe('Remaining credits of the user'),
              creditsType: type("'sendLimit'").describe(
                'This is the type of the credit, "Send Limit" is one\nof the possible types of credit of a user. "Send\nLimit" implies the total number of emails you can\nsend to the subscribers in your account.',
              ),
              'endDate?': type('string').describe(
                'Date of the period from which the plan will end\n(Unix timestamp format)',
              ),
              'startDate?': type('string').describe(
                'Date of the period from which the plan will start\n(Unix timestamp format)',
              ),
              type: type("'payAsYouGo' | 'free' | 'subscription' | 'sms'").describe(
                'Displays the plan type of the user',
              ),
            }),
          )
            .array()
            .describe('Information about your plans and credits'),
          'planVerticals?': type(
            type({
              planCategory: type("'Marketing' | 'Chat' | 'CRM'").describe('Category of the plan'),
              planType: type('string').describe('Type of plan within the category'),
              name: type('string').describe('Name of the plan'),
              status: type("'active' | 'inactive'").describe('Current status of the plan'),
              'startDate?': type('string').describe('Plan start date (Unix timestamp)'),
              'endDate?': type('string').describe('Plan end date (Unix timestamp)'),
              'users?': type({
                purchasedSeats: type('string').describe('Number of purchased user seats'),
                usedSeats: type('string').describe('Number of used user seats'),
              }).describe('User seat information for the plan'),
              'credits?': type('string').describe(
                'Credits allocated for this plan category (optional, may not be present for all plan categories)',
              ),
            }),
          )
            .array()
            .describe('Detailed information about different plan categories'),
          relay: type({
            data: type({
              port: type('number.integer').describe('Port used for SMTP Relay'),
              relay: type('string').describe('URL of the SMTP Relay'),
              userName: type('string.email').describe(
                'Email to use as login on transactional platform',
              ),
            }).describe('Data regarding the transactional email account'),
            enabled: type('boolean').describe(
              'Status of your transactional email Account\n(true=Enabled, false=Disabled)',
            ),
          }).describe('Information about your transactional email account'),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
