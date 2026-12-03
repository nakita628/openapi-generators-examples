import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'

export const mmsHandler = new Hono()
  .put(
    '/mms/cancel-all',
    describeRoute({
      description: '',
      operationId: 'Cancel All MMS',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: { count: 2 },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: '2 MMS have been cancelled.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Cancel All MMS',
      tags: ['MMS'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mms/history/export?filename=:filename',
    describeRoute({
      description: '',
      operationId: 'Export MMS History',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      url: 'https://rest.clicksend.com/files/22D55AF9-6CF0-476D-A8B3-82A998FD2738?filename=export.csv',
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Download your file here.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Export MMS History',
      tags: ['MMS'],
    }),
    validator('param', z.object({ filename: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mms/history?q=:q&order_by=:order_by&date_from=:date_from&date_to=:date_to',
    describeRoute({
      description: '',
      operationId: 'Get MMS History',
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
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/2D789145-3E66-4038-9BA5-EF3DEEE82386.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 7,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467356623,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: '2453E085-C1F8-47EC-AD35-B793960B1313',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467356623',
                          status: 'Failed',
                          status_code: '301',
                          status_text: 'Unable to process your MMS for sending.',
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/2D789145-3E66-4038-9BA5-EF3DEEE82386.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 8,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467356623,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: '54889DC7-A840-4A21-A977-EBE8C51FC2F8',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467356623',
                          status: 'Queued:WaitSend',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/2D789145-3E66-4038-9BA5-EF3DEEE82386.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 9,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467356623,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: 'F2E75443-35A4-4300-9D12-E67682E762DB',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467356623',
                          status: 'Queued:WaitSend',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/2D789145-3E66-4038-9BA5-EF3DEEE82386.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 10,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467356623,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: '26B77CD6-5C98-46C7-A6DF-F76F29B7E09F',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467356623',
                          status: 'Queued:WaitSend',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/2D789145-3E66-4038-9BA5-EF3DEEE82386.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 11,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467356623,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: '70BAB69D-8EA5-417C-A8EA-7F0D843E30F3',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467356623',
                          status: 'Sent',
                          status_code: '200',
                          status_text: 'Sent',
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/601D3E45-49FD-4653-B8F7-ED70B5CB9A43.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 4,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467358732,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: '42E3C025-FD9D-4C9F-B374-C7DF5337F6AF',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467358732',
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/601D3E45-49FD-4653-B8F7-ED70B5CB9A43.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 5,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467358732,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: '218D5034-89A0-4C6C-B8F9-006BEF50B92B',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467358732',
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/601D3E45-49FD-4653-B8F7-ED70B5CB9A43.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 6,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467358732,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: 'EFCF9FAA-1BCA-4C58-884A-257C0D87124E',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467358732',
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/601D3E45-49FD-4653-B8F7-ED70B5CB9A43.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 7,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467358732,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: '3E0DC217-7D0F-4C20-A3F2-E3362B938CAF',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467358732',
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/601D3E45-49FD-4653-B8F7-ED70B5CB9A43.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 8,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467358732,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: '7827223E-0D73-49A1-95D0-8B85C3F5CC71',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467358732',
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/601D3E45-49FD-4653-B8F7-ED70B5CB9A43.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 9,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467358732,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: '0D902342-3873-4EE9-A86A-CA1B0B755BBA',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467358732',
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/601D3E45-49FD-4653-B8F7-ED70B5CB9A43.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 10,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467358732,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: '0549ADFD-9D70-4B1A-B62F-875A05B481D9',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467358732',
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/601D3E45-49FD-4653-B8F7-ED70B5CB9A43.gif',
                          body: 'John This is a test message.',
                          carrier: '',
                          contact_id: 11,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467358732,
                          direction: 'out',
                          from: '+61298444213',
                          from_email: null,
                          list_id: 429,
                          message_id: '1327677D-D2EF-4442-A0F3-B480C7E94359',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467358732',
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61298444214',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/C755FD73-AD7A-4EB8-A521-FC10BB37F3B7.gif',
                          body: 'This is a test message.',
                          carrier: 'Telstra',
                          contact_id: null,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467363093,
                          direction: 'out',
                          from: '',
                          from_email: null,
                          list_id: null,
                          message_id: '42ABDB50-3DAE-41B5-8F48-6F227F38DB2E',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467363093',
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61437887633',
                          user_id: 1,
                        },
                        {
                          _api_username: 'my_api_username',
                          _media_file_url:
                            'http://yourdomain.com/_mms/2289C892-7518-4FBB-9A1C-7C34A93F6328.gif',
                          body: 'This is a test message.',
                          carrier: 'Telstra',
                          contact_id: null,
                          country: 'AU',
                          custom_string: '',
                          date_added: 1467363210,
                          direction: 'out',
                          from: '',
                          from_email: null,
                          list_id: null,
                          message_id: '53271F40-EEB2-4DE9-A525-F0620211A4C9',
                          message_parts: '1.00',
                          message_price: '2.4200',
                          priority: 10,
                          schedule: '1467363210',
                          status: 'Queued',
                          status_code: null,
                          status_text: null,
                          subaccount_id: 1,
                          subject: 'This is a subject',
                          to: '+61437887633',
                          user_id: 1,
                        },
                      ],
                      from: 1,
                      last_page: 3,
                      next_page_url: '/?page=2',
                      per_page: 15,
                      prev_page_url: null,
                      to: 15,
                      total: 31,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your history.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get MMS History',
      tags: ['MMS'],
    }),
    validator(
      'param',
      z.object({ q: z.string(), order_by: z.string(), date_from: z.string(), date_to: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mms/price',
    describeRoute({
      description: '',
      operationId: 'Get Price',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _currency: {
                        currency_name_long: 'Australian Dollars',
                        currency_name_short: 'AUD',
                        currency_prefix_c: 'c',
                        currency_prefix_d: '$',
                      },
                      messages: [
                        {
                          _media_file_url:
                            'http://yourdomain.com/_mms/279FDB02-DC5A-449C-869A-AFB5F0E632B4.gif',
                          body: 'John This is a test message.',
                          contact_id: 4,
                          country: 'AU',
                          custom_string: '',
                          from: 'test',
                          list_id: 429,
                          message_id: '2E7EFEC7-70FE-4E29-8F80-31A2F59003E8',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url:
                            'http://yourdomain.com/_mms/279FDB02-DC5A-449C-869A-AFB5F0E632B4.gif',
                          body: 'John This is a test message.',
                          contact_id: 5,
                          country: 'AU',
                          custom_string: '',
                          from: 'test',
                          list_id: 429,
                          message_id: '773DE8EE-DF60-46F5-ADCB-1E28AF5B1FED',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url:
                            'http://yourdomain.com/_mms/279FDB02-DC5A-449C-869A-AFB5F0E632B4.gif',
                          body: 'John This is a test message.',
                          contact_id: 6,
                          country: 'AU',
                          custom_string: '',
                          from: 'test',
                          list_id: 429,
                          message_id: '52774EFE-4310-4202-AE19-71FDD0086B15',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url:
                            'http://yourdomain.com/_mms/279FDB02-DC5A-449C-869A-AFB5F0E632B4.gif',
                          body: 'John This is a test message.',
                          contact_id: 7,
                          country: 'AU',
                          custom_string: '',
                          from: 'test',
                          list_id: 429,
                          message_id: '97E06BA5-C106-40ED-ABD1-7B6CF4673278',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url:
                            'http://yourdomain.com/_mms/279FDB02-DC5A-449C-869A-AFB5F0E632B4.gif',
                          body: 'John This is a test message.',
                          contact_id: 8,
                          country: 'AU',
                          custom_string: '',
                          from: 'test',
                          list_id: 429,
                          message_id: '5FB49B3E-FE94-4556-B5C2-5F874211A04E',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url:
                            'http://yourdomain.com/_mms/279FDB02-DC5A-449C-869A-AFB5F0E632B4.gif',
                          body: 'John This is a test message.',
                          contact_id: 9,
                          country: 'AU',
                          custom_string: '',
                          from: 'test',
                          list_id: 429,
                          message_id: 'AFAC3FCA-B05F-43E5-967F-9F78E206C2C7',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url:
                            'http://yourdomain.com/_mms/279FDB02-DC5A-449C-869A-AFB5F0E632B4.gif',
                          body: 'John This is a test message.',
                          contact_id: 10,
                          country: 'AU',
                          custom_string: '',
                          from: 'test',
                          list_id: 429,
                          message_id: 'E7C11ECB-FC96-42C1-83F9-3AA106D1A183',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url:
                            'http://yourdomain.com/_mms/279FDB02-DC5A-449C-869A-AFB5F0E632B4.gif',
                          body: 'John This is a test message.',
                          contact_id: 11,
                          country: 'AU',
                          custom_string: '',
                          from: 'test',
                          list_id: 429,
                          message_id: 'D84AD2E9-DE92-46E0-8A9B-14509496E644',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                      ],
                      queued_count: 8,
                      total_count: 8,
                      total_price: 19.36,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Messages queued for delivery.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ basic: [] }],
      summary: 'Get Price',
      tags: ['MMS'],
    }),
    validator(
      'json',
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          from: z
            .string()
            .meta({
              description:
                'Your sender id - [more info](http://help.clicksend.com/SMS/what-is-a-sender-id-or-sender-number).',
            })
            .exactOptional(),
          from_email: z
            .string()
            .meta({
              description:
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
            })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          media_file: z.string().meta({ description: 'Media file you want to send.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          subject: z.string().meta({ description: 'Subject line. Maximum 20 characters.' }),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
          examples: [
            {
              media_file: 'http://yourdomain.com/tpLaX6A.gif',
              messages: [
                {
                  body: 'This is a test body with special character: 英',
                  country: 'AU',
                  from: 'test',
                  source: 'php',
                  subject: 'This is a subject',
                  to: '+61437111222',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mms/receipts',
    describeRoute({
      description: '',
      operationId: 'Get all Delivery Receipts',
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
                          custom_string: '',
                          error_code: '',
                          error_text: '',
                          message_id: '88AB118E-EB1B-478C-98CE-6C73ABA23F67',
                          message_type: 'mms',
                          status_code: 'Completed',
                          status_text: '',
                          subaccount_id: 1,
                          timestamp: '1451200622',
                          timestamp_send: '1450854013',
                        },
                        {
                          custom_string: '',
                          error_code: '',
                          error_text: '',
                          message_id: '88AB118E-EB1B-478C-98CE-6C73ABA23F67',
                          message_type: 'mms',
                          status_code: 'Completed',
                          status_text: '',
                          subaccount_id: 1,
                          timestamp: '1451200622',
                          timestamp_send: '1450854013',
                        },
                        {
                          custom_string: '',
                          error_code: '',
                          error_text: '',
                          message_id: '88AB118E-EB1B-478C-98CE-6C73ABA23F67',
                          message_type: 'mms',
                          status_code: 'Completed',
                          status_text: '',
                          subaccount_id: 1,
                          timestamp: '1451200622',
                          timestamp_send: '1450854013',
                        },
                      ],
                      from: 1,
                      last_page: 1,
                      next_page_url: null,
                      per_page: 15,
                      prev_page_url: null,
                      to: 3,
                      total: 3,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here are your delivery receipts.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get all Delivery Receipts',
      tags: ['MMS'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mms/receipts-read',
    describeRoute({
      description: '',
      operationId: 'Mark Receipts As Read',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: null,
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Receipts has been marked as read.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Mark Receipts As Read',
      tags: ['MMS'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mms/receipts/:message_id',
    describeRoute({
      description: '',
      operationId: 'Get Delivery Receipt',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _media_file_url:
                        'http://yourdomain.com/_mms/601D3E45-49FD-4653-B8F7-ED70B5CB9A43.gif',
                      body: 'John This is a test message.',
                      carrier: '',
                      contact_id: 7,
                      country: 'AU',
                      custom_string: '',
                      date_added: 1467358732,
                      direction: 'out',
                      from: '+61298444213',
                      from_email: null,
                      list_id: 429,
                      message_id: '3E0DC217-7D0F-4C20-A3F2-E3362B938CAF',
                      message_parts: '1.00',
                      message_price: '2.420000',
                      priority: 10,
                      schedule: '1467358732',
                      status: 'Queued',
                      status_code: null,
                      status_text: null,
                      subaccount_id: 1,
                      subject: 'This is a subject',
                      to: '+61298444214',
                      user_id: 1,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Here is your MMS receipt.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Get Delivery Receipt',
      tags: ['MMS'],
    }),
    validator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mms/send',
    describeRoute({
      description: '',
      operationId: 'Send MMS',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: {
                      _currency: {
                        currency_name_long: 'Australian Dollars',
                        currency_name_short: 'AUD',
                        currency_prefix_c: 'c',
                        currency_prefix_d: '$',
                      },
                      messages: [
                        {
                          _media_file_url: 'https://yourdomain.com/tpLaX6A.gif',
                          body: 'John This is a test message.',
                          contact_id: 4,
                          country: 'AU',
                          custom_string: '',
                          from: '+61298444213',
                          list_id: 429,
                          message_id: 'D7A79BF1-4806-43F8-8339-6B9F8385D9A4',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url: 'http://yourdomain.com/tpLaX6A.gif',
                          body: 'John This is a test message.',
                          contact_id: 5,
                          country: 'AU',
                          custom_string: '',
                          from: '+61298444213',
                          list_id: 429,
                          message_id: '73034A6D-4F90-4DE3-9F9B-64F228A30195',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url: 'http://yourdomain.com/tpLaX6A.gif',
                          body: 'John This is a test message.',
                          contact_id: 6,
                          country: 'AU',
                          custom_string: '',
                          from: '+61298444213',
                          list_id: 429,
                          message_id: 'A1E139C1-3CB0-42C8-A8EC-070BE5FE2D06',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url: 'http://yourdomain.com/tpLaX6A.gif',
                          body: 'John This is a test message.',
                          contact_id: 7,
                          country: 'AU',
                          custom_string: '',
                          from: '+61298444213',
                          list_id: 429,
                          message_id: 'D202B823-C4ED-40F8-8F6E-08BF3EAE24D2',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url: 'http://yourdomain.com/tpLaX6A.gif',
                          body: 'John This is a test message.',
                          contact_id: 8,
                          country: 'AU',
                          custom_string: '',
                          from: '+61298444213',
                          list_id: 429,
                          message_id: '50469507-2C91-4EB0-A628-DEF8A921D53C',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url: 'http://yourdomain.com/tpLaX6A.gif',
                          body: 'John This is a test message.',
                          contact_id: 9,
                          country: 'AU',
                          custom_string: '',
                          from: '+61298444213',
                          list_id: 429,
                          message_id: 'AFF1D0A3-1BDC-4A4F-8290-1A112579AB88',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url: 'http://yourdomain.com/tpLaX6A.gif',
                          body: 'John This is a test message.',
                          contact_id: 10,
                          country: 'AU',
                          custom_string: '',
                          from: '+61298444213',
                          list_id: 429,
                          message_id: '81C3CB6D-FD6C-44BF-9542-46FACFC423FB',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                        {
                          _media_file_url: 'http://yourdomain.com/tpLaX6A.gif',
                          body: 'John This is a test message.',
                          contact_id: 11,
                          country: 'AU',
                          custom_string: '',
                          from: '+61298444213',
                          list_id: 429,
                          message_id: '55B901D2-38BD-4A3F-839C-E647FC0B4BAB',
                          message_parts: 1,
                          message_price: '2.4200',
                          schedule: '',
                          status: 'SUCCESS',
                          subject: 'This is a subject',
                          to: '+61298444214',
                        },
                      ],
                      queued_count: 8,
                      total_count: 8,
                      total_price: 19.36,
                    },
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'Messages queued for delivery.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      security: [{ basic: [] }],
      summary: 'Send MMS',
      tags: ['MMS'],
    }),
    validator(
      'json',
      z
        .object({
          body: z.string().meta({ description: 'Your message.' }),
          country: z.string().meta({ description: 'Recipient country.' }).exactOptional(),
          custom_string: z
            .string()
            .meta({
              description:
                'Your reference. Will be passed back with all replies and delivery reports.',
            })
            .exactOptional(),
          from: z
            .string()
            .meta({
              description:
                'The number to send from. Either leave blank or use a ClickSend number only.',
            })
            .exactOptional(),
          from_email: z
            .string()
            .meta({
              description:
                'An email address where the reply should be emailed to. If omitted, the reply will be emailed back to the user who sent the outgoing SMS.',
            })
            .exactOptional(),
          list_id: z
            .number()
            .meta({
              description: "Your list ID if sending to a whole list. Can be used instead of 'to'.",
            })
            .exactOptional(),
          media_file: z.string().meta({ description: 'Media file you want to send.' }),
          schedule: z
            .number()
            .meta({
              description:
                'Leave blank for immediate delivery. Your schedule time as a [unix timestamp](http://help.clicksend.com/what-is-a-unix-timestamp).',
            })
            .exactOptional(),
          source: z
            .string()
            .meta({ description: "Your method of sending e.g. 'wordpress', 'php', 'c#'." })
            .exactOptional(),
          subject: z.string().meta({ description: 'Subject line. Maximum 20 characters.' }),
          to: z
            .string()
            .meta({
              description:
                'Recipient number in E.164 format or local format ([more info](https://help.clicksend.com/SMS/what-format-does-the-recipient-phone-number-need-to-be-in)).',
            }),
        })
        .meta({
          examples: [
            {
              media_file: 'http://yourdomain.com/tpLaX6A.gif',
              messages: [
                {
                  body: 'This is a test body with special character: 英',
                  country: 'AU',
                  from: 'test',
                  source: 'php',
                  subject: 'This is a subject',
                  to: '+61437111222',
                },
              ],
            },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/mms/:message_id/cancel',
    describeRoute({
      description: '',
      operationId: 'Cancel MMS',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: null,
                    http_code: 200,
                    response_code: 'SUCCESS',
                    response_msg: 'MMS has been cancelled.',
                  },
                },
              },
            },
          },
          description: 'OK',
          headers: {},
        },
      },
      summary: 'Cancel MMS',
      tags: ['MMS'],
    }),
    validator('param', z.object({ message_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
