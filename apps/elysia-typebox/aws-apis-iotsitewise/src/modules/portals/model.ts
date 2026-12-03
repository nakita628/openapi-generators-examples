import { t, type UnwrapSchema } from 'elysia'
import {
  ARNSchema,
  IDSchema,
  ImageFileSchema,
  ImageFileDataSchema,
  ImageFileTypeSchema,
  TagValueSchema,
} from '../../components/schemas'

export const PortalsModel = {
  ListPortalsQuery: t.Object({
    nextToken: t.Optional(t.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 4096 })),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListPortalsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePortalHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePortalBody: t.Object({
    portalName: t.String({
      pattern: '[^\\u0000-\\u001F\\u007F]+',
      minLength: 1,
      maxLength: 256,
      description: 'A friendly name for the portal.',
    }),
    portalDescription: t.Optional(
      t.String({
        pattern: '[^\\u0000-\\u001F\\u007F]+',
        minLength: 1,
        maxLength: 2048,
        description: 'A description for the portal.',
      }),
    ),
    portalContactEmail: t.String({
      pattern: '[^@]+@[^@]+',
      minLength: 1,
      maxLength: 255,
      description: "The Amazon Web Services administrator's contact email address.",
    }),
    clientToken: t.Optional(
      t.String({
        pattern: '\\S{36,64}',
        minLength: 36,
        maxLength: 64,
        description:
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
      }),
    ),
    portalLogoImageFile: t.Optional(
      t.Object(
        {
          data: t.Optional(t.Intersect([ImageFileDataSchema, t.Unknown()])),
          type: t.Optional(t.Intersect([ImageFileTypeSchema, t.Unknown()])),
        },
        { description: 'Contains an image file.' },
      ),
    ),
    roleArn: t.String({
      pattern: '.*',
      minLength: 1,
      maxLength: 1600,
      description:
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
    }),
    tags: t.Optional(
      t.Record(t.String(), TagValueSchema, {
        minProperties: 1,
        maxProperties: 50,
        description:
          'A list of key-value pairs that contain metadata for the portal. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
      }),
    ),
    portalAuthMode: t.Optional(
      t.UnionEnum(['IAM', 'SSO'], {
        description:
          '<p>The service to use to authenticate users to the portal. Choose from the following options:</p> <ul> <li> <p> <code>SSO</code> – The portal uses IAM Identity Center (successor to Single Sign-On) to authenticate users and manage user permissions. Before you can create a portal that uses IAM Identity Center, you must enable IAM Identity Center. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-get-started.html#mon-gs-sso">Enabling IAM Identity Center</a> in the <i>IoT SiteWise User Guide</i>. This option is only available in Amazon Web Services Regions other than the China Regions.</p> </li> <li> <p> <code>IAM</code> – The portal uses Identity and Access Management to authenticate users and manage user permissions.</p> </li> </ul> <p>You can\'t change this value after you create a portal.</p> <p>Default: <code>SSO</code> </p>',
        default: undefined,
      }),
    ),
    notificationSenderEmail: t.Optional(
      t.String({
        pattern: '[^@]+@[^@]+',
        minLength: 1,
        maxLength: 255,
        description:
          '<p>The email address that sends alarm notifications.</p> <important> <p>If you use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">IoT Events managed Lambda function</a> to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the sender email address in Amazon SES</a>.</p> </important>',
      }),
    ),
    alarms: t.Optional(
      t.Object(
        {
          alarmRoleArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
          notificationLambdaArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
        },
        {
          description:
            'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
        },
      ),
    ),
  }),
  DescribePortalParams: t.Object({
    portalId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DescribePortalHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePortalParams: t.Object({
    portalId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  UpdatePortalHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePortalBody: t.Object({
    portalName: t.String({
      pattern: '[^\\u0000-\\u001F\\u007F]+',
      minLength: 1,
      maxLength: 256,
      description: 'A new friendly name for the portal.',
    }),
    portalDescription: t.Optional(
      t.String({
        pattern: '[^\\u0000-\\u001F\\u007F]+',
        minLength: 1,
        maxLength: 2048,
        description: 'A new description for the portal.',
      }),
    ),
    portalContactEmail: t.String({
      pattern: '[^@]+@[^@]+',
      minLength: 1,
      maxLength: 255,
      description: "The Amazon Web Services administrator's contact email address.",
    }),
    portalLogoImage: t.Optional(
      t.Object(
        { id: t.Optional(t.Intersect([IDSchema, t.Unknown()])), file: t.Optional(ImageFileSchema) },
        {
          description:
            '<p>Contains an image that is one of the following:</p> <ul> <li> <p>An image file. Choose this option to upload a new image.</p> </li> <li> <p>The ID of an existing image. Choose this option to keep an existing image.</p> </li> </ul>',
        },
      ),
    ),
    roleArn: t.String({
      pattern: '.*',
      minLength: 1,
      maxLength: 1600,
      description:
        'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
    }),
    clientToken: t.Optional(
      t.String({
        pattern: '\\S{36,64}',
        minLength: 36,
        maxLength: 64,
        description:
          "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
      }),
    ),
    notificationSenderEmail: t.Optional(
      t.String({
        pattern: '[^@]+@[^@]+',
        minLength: 1,
        maxLength: 255,
        description: 'The email address that sends alarm notifications.',
      }),
    ),
    alarms: t.Optional(
      t.Object(
        {
          alarmRoleArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
          notificationLambdaArn: t.Optional(t.Intersect([ARNSchema, t.Unknown()])),
        },
        {
          description:
            'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
        },
      ),
    ),
  }),
  DeletePortalParams: t.Object({
    portalId: t.String({
      pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
      minLength: 36,
      maxLength: 36,
    }),
  }),
  DeletePortalQuery: t.Object({
    clientToken: t.Optional(t.String({ pattern: '\\S{36,64}', minLength: 36, maxLength: 64 })),
  }),
  DeletePortalHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PortalsModel = {
  [k in keyof typeof PortalsModel]: UnwrapSchema<(typeof PortalsModel)[k]>
}
