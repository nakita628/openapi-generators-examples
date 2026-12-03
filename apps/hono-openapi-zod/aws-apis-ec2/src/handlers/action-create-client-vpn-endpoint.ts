import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  StringSchema,
  SecurityGroupIdSchema,
  CreateClientVpnEndpointResultSchema,
  ClientVpnAuthenticationRequestSchema,
  TagSchema,
  ResourceTypeSchema,
} from '../components'

export const actionCreateClientVpnEndpointHandler = new Hono()
  .get(
    '/#Action=CreateClientVpnEndpoint',
    describeRoute({
      operationId: 'GET_CreateClientVpnEndpoint',
      description:
        'Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure to enable and manage client VPN sessions. It is the destination endpoint at which all client VPN sessions are terminated.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClientVpnEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ClientCidrBlock: z.string(),
        ServerCertificateArn: z.string(),
        Authentication: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ClientVpnAuthenticationRequestSchema),
        ),
        ConnectionLogOptions: z
          .object({
            Enabled: z
              .intersection(
                z.stringbool(),
                z.any().meta({ description: 'Indicates whether connection logging is enabled.' }),
              )
              .exactOptional(),
            CloudwatchLogGroup: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the CloudWatch Logs log group. Required if connection logging is enabled.',
                  }),
              )
              .exactOptional(),
            CloudwatchLogStream: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The name of the CloudWatch Logs log stream to which the connection data is published.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Describes the client connection logging options for the Client VPN endpoint.',
          }),
        DnsServers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        TransportProtocol: z.enum(['tcp', 'udp']).exactOptional(),
        VpnPort: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Description: z.string().exactOptional(),
        SplitTunnel: z.stringbool().exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        ClientToken: z.string().exactOptional(),
        TagSpecification: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.intersection(
                z
                  .object({
                    ResourceType: z
                      .intersection(
                        ResourceTypeSchema,
                        z.any().meta({ description: 'The type of resource to tag on creation.' }),
                      )
                      .exactOptional(),
                    Tags: z
                      .intersection(
                        z.preprocess(
                          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                          z.array(z.intersection(TagSchema, z.any())),
                        ),
                        z.any().meta({ description: 'The tags to apply to the resource.' }),
                      )
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      "<p>The tags to apply to a resource when the resource is being created. When you specify a tag, you must specify the resource type to tag, otherwise the request will fail.</p> <note> <p>The <code>Valid Values</code> lists all the resource types that can be tagged. However, the action you're using might not support tagging all of these resource types. If you try to tag a resource type that is unsupported for the action you're using, you'll get an error.</p> </note>",
                  }),
                z.any(),
              ),
            ),
          )
          .exactOptional(),
        SecurityGroupId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(SecurityGroupIdSchema, z.any())),
          )
          .exactOptional(),
        VpcId: z.string().exactOptional(),
        SelfServicePortal: z.enum(['enabled', 'disabled']).exactOptional(),
        ClientConnectOptions: z
          .object({
            Enabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      'Indicates whether client connect options are enabled. The default is <code>false</code> (not enabled).',
                  }),
              )
              .exactOptional(),
            LambdaFunctionArn: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'The Amazon Resource Name (ARN) of the Lambda function used for connection authorization.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'The options for managing connection authorization for new client connections.',
          })
          .exactOptional(),
        SessionTimeoutHours: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        ClientLoginBannerOptions: z
          .object({
            Enabled: z
              .intersection(
                z.stringbool(),
                z
                  .any()
                  .meta({
                    description:
                      '<p>Enable or disable a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.</p> <p>Valid values: <code>true | false</code> </p> <p>Default value: <code>false</code> </p>',
                  }),
              )
              .exactOptional(),
            BannerText: z
              .intersection(
                StringSchema,
                z
                  .any()
                  .meta({
                    description:
                      'Customizable text that will be displayed in a banner on Amazon Web Services provided clients when a VPN session is established. UTF-8 encoded characters only. Maximum of 1400 characters.',
                  }),
              )
              .exactOptional(),
          })
          .meta({
            description:
              'Options for enabling a customizable text banner that will be displayed on Amazon Web Services provided clients when a VPN session is established.',
          })
          .exactOptional(),
        Action: z.literal('CreateClientVpnEndpoint'),
        Version: z.literal('2016-11-15'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateClientVpnEndpoint',
    describeRoute({
      operationId: 'POST_CreateClientVpnEndpoint',
      description:
        'Creates a Client VPN endpoint. A Client VPN endpoint is the resource you create and configure to enable and manage client VPN sessions. It is the destination endpoint at which all client VPN sessions are terminated.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateClientVpnEndpointResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateClientVpnEndpoint'), Version: z.literal('2016-11-15') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
