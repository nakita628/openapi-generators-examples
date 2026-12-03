import { t, type UnwrapSchema } from 'elysia'
import { EmailActivityResponseCommonFieldsSchema } from '../../components/schemas'

export const MessagesModel = {
  GETMessagesQuery: t.Object({
    query: t.String(),
    limit: t.Optional(t.Number({ minimum: 1, maximum: 1000, default: 10 })),
  }),
  GETMessagesHeaders: t.Object({
    'x-query-id': t.Optional(t.String()),
    'x-cursor': t.Optional(t.String()),
    authorization: t.String({ default: 'Bearer <<YOUR_API_KEY_HERE>>' }),
  }),
  GETMessagesResponse200: t.Object({
    messages: t.Optional(
      t.Array(
        t.Intersect(
          [
            EmailActivityResponseCommonFieldsSchema,
            t.Object({
              clicks_count: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of times links in the message were clicked.',
                }),
              ),
              last_event_time: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'A timestamp of the last event received for the specific message.',
                }),
              ),
              opens_count: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'The number of times the message was opened.',
                }),
              ),
            }),
          ],
          {
            example: {
              clicks_count: 2,
              from_email: 'from@test.com',
              last_event_time: '2017-10-13T18:56:21Z',
              msg_id: 'abc123',
              opens_count: 1,
              status: 'processed',
              subject: 'anim Duis sint veniam',
              to_email: 'test@test.com',
            },
            title: 'Abbv. Message',
          },
        ),
      ),
    ),
  }),
  GETMessagesResponse400: t.Object({ errors: t.Array(t.Object({ message: t.String() })) }),
  GETMessagesResponse429: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  POSTV3MessagesDownloadQuery: t.Object({ query: t.Optional(t.String()) }),
  POSTV3MessagesDownloadHeaders: t.Object({
    authorization: t.String({ default: 'Bearer <<YOUR_API_KEY_HERE>>' }),
  }),
  POSTV3MessagesDownloadResponse202: t.Object({
    message: t.Optional(t.String()),
    status: t.Optional(t.Literal('pending')),
  }),
  POSTV3MessagesDownloadResponse400: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  POSTV3MessagesDownloadResponse429: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  POSTV3MessagesDownloadResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETV3MessagesDownloadDownloadUuidParams: t.Object({
    download_uuid: t.String({ format: 'uuid' }),
  }),
  GETV3MessagesDownloadDownloadUuidHeaders: t.Object({
    authorization: t.String({ default: 'Bearer <<YOUR_API_KEY_HERE>>' }),
  }),
  GETV3MessagesDownloadDownloadUuidResponse200: t.Object({
    csv: t.String({
      pattern:
        '^((http[s]?|ftp):\\/)?\\/?([^:\\/\\s]+)((\\/\\w+)*\\/)([\\w\\-\\.]+[^#?\\s]+)(.*)?(#[\\w\\-]+)?$',
      minLength: 5,
      description:
        'Returns the aws signed link to the csv file which mako UI should perform a get on to trigger the csv download for the user',
    }),
    presigned_url: t.Optional(
      t.String({
        format: 'uri',
        description:
          'A signed link that will allow you to download the CSV file requested by the Request a CSV endpoint.',
      }),
    ),
  }),
  GETV3MessagesDownloadDownloadUuidResponse404: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETV3MessagesDownloadDownloadUuidResponse500: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
  GETV3MessagesMsgIdParams: t.Object({ msg_id: t.String() }),
  GETV3MessagesMsgIdHeaders: t.Object({
    authorization: t.String({ default: 'Bearer <<YOUR_API_KEY_HERE>>' }),
  }),
  GETV3MessagesMsgIdResponse200: t.Intersect(
    [
      EmailActivityResponseCommonFieldsSchema,
      t.Object(
        {
          api_key_id: t.String({
            pattern: '^[A-Za-z0-9]+',
            minLength: 3,
            maxLength: 50,
            description:
              'The ID of the API Key used to authenticate the sending request for the message.',
          }),
          asm_group_id: t.Integer({
            minimum: 1,
            maximum: 9007199254740991,
            description: 'The unsubscribe group associated with this email.',
          }),
          categories: t.Array(t.String(), {
            description: 'Categories users associated to the message',
          }),
          events: t.Array(
            t.Object(
              {
                attempt_num: t.Optional(
                  t.Integer({
                    minimum: 1,
                    maximum: 10,
                    description:
                      'Used with "deferred" events to indicate the attempt number out of 10. One "deferred" entry will exists under events array for each time a message was deferred with error message from the server. ',
                  }),
                ),
                bounce_type: t.UnionEnum(['soft', 'hard'], {
                  description: 'Use to distinguish between types of bounces',
                  default: undefined,
                }),
                event_name: t.UnionEnum(
                  [
                    'bounced',
                    'opened',
                    'clicked',
                    'processed',
                    'dropped',
                    'delivered',
                    'deferred',
                    'spam_report',
                    'unsubscribe',
                    'group_unsubscribe',
                    'group_resubscribe',
                  ],
                  { description: 'Name of event', default: undefined },
                ),
                http_user_agent: t.String({
                  description: 'Client recipient used to click or open message',
                }),
                mx_server: t.String({
                  description: 'The MX server that received the email. For example, mx.gmail.com',
                }),
                processed: t.String({ description: 'The date when the event was processed' }),
                reason: t.Optional(
                  t.String({
                    maxLength: 1024,
                    description:
                      'Explanation of what caused the message to be "bounced", "deferred", or "blocked". Usually contains error message from the server - e.g. message from gmail why mail was deferred.',
                  }),
                ),
                url: t.Optional(
                  t.String({
                    pattern:
                      '^((http[s]?|ftp):\\/)?\\/?([^:\\/\\s]+)((\\/\\w+)*\\/)([\\w\\-\\.]+[^#?\\s]+)(.*)?(#[\\w\\-]+)?$',
                    description:
                      'Used with "clicked" event to indicate which url the user clicked.',
                  }),
                ),
              },
              {
                example: {
                  bounce_type: 'blocked',
                  event_name: 'bounced',
                  http_user_agent: 'in tempor ex dolore est',
                  mx_server: 'quis proident',
                  processed: '2017-10-13T18:56:21Z',
                  reason: 'some reason',
                  url: 'http://3LX,MU}N=B8\'d,K}>bEma{l~!ad%peIF}y>qHfLPWQ$l9b\\!6.1H?$Z9H"il-_gZD>/JPYsGqH4x4_3v090TCtnFalXGFiAdooDxgrDAYNXShUywSxwYr8gKeyc/4sal4VJ3IxEWsG74V5MYQ0mz27jhy7n5DHsUtApQ6zXHS13uO5vYBlJHpJRfuT6/F5nIpkHre2w3eTtN7M6pg9V5stjnnsavKkzQxyTv15CMSDLFwR_BTZwofhWpyBU7B9ypYL79vT97N3LDZyoaM/fNsOLPIqfGBer_Mx9_StergbQYANyOmOSjR6pZof01ky/ZcNDhpu3CkSl4MTtQ3NMCX780pOKQ5SYIPigyvz9IC9WtrCNcOkTxdOPdY0_4MJU4EuTTPmGvO/14KaJCDjIjgrbIqpzuUEL5mET0t2VeVlwvtnOnlHaBE8sic20ze2E0Xt3ETqXyzVJRjLDKh/LWkW8OVp_xkLBCCW7LQngRukKcOiWjMXeCEhYI9HoZ0RsMEWZC8KzRaHc4OI0uXPD4M9pav1LGrI/_0t_RnBnfnqGKsBJr0kdQi/Y6QN_aeawIqX5hDNIU3MF/wWKVWLS0ZFbDfK6KVv5oAid83EpwKoazAMA8MTfEXvHQLO7k7XYWX1Il3eGXL6/wCA96I1SOabzJkZHo2HsFpIC/VBk52Lnpp0xtDH/OCdlQ5e4PpxXQeklp70LPOndr7QKSYEQNUc48n36ixvTjhgpgO8wHsFFYqGcuBMHg9oaCARppQomiQDWYuVPVDynJHdsM1_gWl4/NSs8Y9PL7DrQXOu0UiFRRE0TUsvgqyUgJzlGjUnRziyYeROO75D0K_3aTtbGbCmhaxecos40a1w0PDCNkFp1W/iHwY7922drhsoM6ShwqqwGpAh5HLuU6Q5gqyckeai6YN7HCh9DdHPhhJcatgtMHZDKfQUBVt9ecUlDgiCFF_OnRX/GpzttcsL8E2FoXL9_eAWvSqjodROqx7MZCA/ORdnR/IssPCYP1kTHTIL5mZxv4UGEpyNjUzt4GdSJJTm0nztltWDYX8_Ezl2JvpLVnGVTJxobb4yQIJhe3n64khbOFyFLKHWEniIolm/AxpZQYmseWlVqrIz3YXU59XaSbTTrdCHNhvwF1ogXiiggN6TZ2B3QY_mBEtAp/SD0ONPVqEUkTNAFWTgnnlv6ZIMdMbTw5uZwtFRlB7qDvQouml9kujGmRu6k7zZMTOwWowRNtpboLUcL2NzkVgK6N1Zi2vq/Nt4NJvM5_l1dpIIbwJv_CIcZQZOqPtRWULa2iVxfmJJQaqgLQPwSHQH1zuRJMhraEsPjqVQRC0pZpSt/24VBDN8y31Ye/y_ekWxMdZCvr978C/WrdcTi29kxjJLyT9BII7BsgT5vLuI2l7ntqRAhAUWMs/h9JR0i8RbX5OfB46q41/TfmSdgi97bCR2HfgflyypXwKhRfKYU2MVpu2Dd90WQUlm7hZV8dSfGusuMj/nPMpRVWcbnvlAdsehJCPbLv6n4qdLSPeoMBo32acAGgu1BwBG8JsBgbH43yYi5X7UdGRWKqm_ZbqaDEKH3ncU/uA8EOJb41VfGho4LUeOi1IeYwVAhFEyO6YbteYZecEubrNFZrWWjZUqhzouzY95TeWU8E4StCXVPKlYPiFiwUSX20kG0lVtDbAy/7u4f4x0cYlFOvI1UN1qoOExmNxnxzQQFeM5exWfW2JrRXq5e0UdAJr4q2o9Y_0WaGfhL/nP6Ei06YajDKr11dK5H0LX/9CGTC37HFZeopyopzP_7fvGFkqIRoGTS48pLaIFz3gwpQNlWXUFCsd/PnRlsqJ3SBQSgp_AQe2cP6iBNy2bJI8lkxwY5YVDDdjxusuCcafdjfs2aUa/4tr_iMnNBnd27GxjQI28_JGJlfbOaajVJOxuPMT4ELpYCfPiFjdSbJyE0/gCwtj0rgDKSLWJnOPJ5TAJ935gCqeIsBhOhfcZX413GdilBZRRYEjCVKfOuWzHZ3GW/8yjyk5e_WMNv5F6xggl07w90DBwpx/Q/iWfncqMuSfoeFeqHQkDL9F5W19j1cGuAcyfIYMAXztHXpgTKh9vZcsLYC7LcgKr4FQj3JjEvtnDG2PjcMjGF/MnbCRCz22Ho410_vE9M1Hpq0wdk_i5DbZKNoSwlPgey9URkpuX146TcDdsx_VWDenCepY5HwMr9CPOY9hzUs/c5AWeUMXk/gvsI81Jkv5rHpEnNBUZXYzfqkwQfffhmrc/StLCtzRRlja8dpsEWdkzoKR9Kdxq1qAs5f0sdrGjVRLTT_s1Q2P59zhA/QmS4bubi64cYot3gSIgdNnkjA2GjCp1ETVa548_U9B6boTKDVmaKJlVIDvqL84RC3WI7Er/8opi2lZ48W83Ur47BRh38oOnI0agrCyZz8bp1w_gfVRlSO8PS0i/l_/qxq5xpLbhPkdxVoyZVsNAZchfnmkIHyIk5IK6EUDXdMR21y6OvKW50ZbooAtk9ymynBj4dAYMsd25RV7FE1I1vRTsiDw52/.E5WC0Ymo2zn.qelSbhzr-4laArYiWP.dwJB6qm_6rs0Rm5UXYaYtUNbh76_jJp_X1xQUCDSgbr2KOkDU0"Q/-4dV"Yk3QGg[(O86=Pf"e17K4\'r{)kicofHSXcMmP@>VF^`~4j4F*L/1]tD+Lw!WI!@]*OZm6C`M$u96}*O<U;_cZ84k.|nIqpAaeiroItOenDBL',
                },
                title: 'Event',
              },
            ),
            { description: 'List of events related to email message' },
          ),
          originating_ip: t.String({
            format: 'ipv4',
            description: 'This is the IP of the user who sent the message.',
          }),
          outbound_ip: t.String({
            format: 'ipv4',
            description: 'IP used to send to the remote Mail Transfer Agent.',
          }),
          outbound_ip_type: t.UnionEnum(['dedicated', 'shared'], {
            description: 'Whether or not the outbound IP is dedicated vs shared',
            default: undefined,
          }),
          teammate: t.String({
            pattern: '^$|^[A-Za-z0-9]+',
            minLength: 0,
            maxLength: 64,
            description: "Teammate's username",
          }),
          template_id: t.String({
            description:
              'The ID associated with a Twilio SendGrid email template used to format the message.',
          }),
          unique_args: t.String({
            description: 'JSON hash of key-value pairs associated with the message.',
            default: 'Null',
          }),
        },
        {
          example: {
            api_key_id: 'sdfsdfsdf123',
            asm_group_id: 11376349,
            categories: ['hi', 'bye'],
            events: [
              {
                event_name: 'bounced',
                processed: 1492453589,
                server_response: 'some error message',
              },
            ],
            from_email: 'jane_doe@example.com',
            msg_id: 'in aliquip id aliqua',
            originating_ip: '2.3.4.5',
            outbound_ip: '1.2.3.4',
            outbound_ip_type: 'dedicated',
            status: 'not delivered',
            subject: 'est incididunt adipisicing pariatur',
            teammate: '',
            template_id: '123e4567-e89b-12d3-a456-426655440000',
            to_email: 'send@test.com',
            unique_args: "{'key': 'value'}",
          },
        },
      ),
    ],
    {
      example: {
        api_key_id: 'sdfsdfsdf123',
        asm_group_id: 11376349,
        categories: ['hi', 'bye'],
        events: [
          { event_name: 'bounced', processed: 1492453589, server_response: 'some error message' },
        ],
        from_email: 'test@test.com',
        msg_id: 'in aliquip id aliqua',
        originating_ip: '2.3.4.5',
        outbound_ip: '1.2.3.4',
        outbound_ip_type: 'dedicated',
        status: 'not delivered',
        subject: 'est incididunt adipisicing pariatur',
        teammate: '',
        template_id: '123e4567-e89b-12d3-a456-426655440000',
        to_email: 'send@test.com',
        unique_args: "{'key': 'value'}",
      },
      title: 'Message',
    },
  ),
  GETV3MessagesMsgIdResponse400: t.Unknown(),
  GETV3MessagesMsgIdResponse404: t.Object({
    errors: t.Optional(
      t.Array(t.Object({ field: t.Optional(t.String()), message: t.Optional(t.String()) })),
    ),
  }),
  GETV3MessagesMsgIdResponse429: t.Object({
    errors: t.Optional(t.Array(t.Object({ message: t.Optional(t.String()) }))),
  }),
} as const

export type MessagesModel = {
  [k in keyof typeof MessagesModel]: UnwrapSchema<(typeof MessagesModel)[k]>
}
