import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  IDSchema,
  TagValueSchema,
  ImageFileDataSchema,
  ImageFileTypeSchema,
  ARNSchema,
  ImageFileSchema,
} from '../components'

export const portalsHandler = new Hono()
  .get(
    '/portals',
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(
          Type.String({ pattern: '[A-Za-z0-9+/=]+', minLength: 1, maxLength: 4096 }),
        ),
        maxResults: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portals',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        portalName: Type.String({
          pattern: '[^\\u0000-\\u001F\\u007F]+',
          minLength: 1,
          maxLength: 256,
          description: 'A friendly name for the portal.',
        }),
        portalDescription: Type.Optional(
          Type.String({
            pattern: '[^\\u0000-\\u001F\\u007F]+',
            minLength: 1,
            maxLength: 2048,
            description: 'A description for the portal.',
          }),
        ),
        portalContactEmail: Type.String({
          pattern: '[^@]+@[^@]+',
          minLength: 1,
          maxLength: 255,
          description: "The Amazon Web Services administrator's contact email address.",
        }),
        clientToken: Type.Optional(
          Type.String({
            pattern: '\\S{36,64}',
            minLength: 36,
            maxLength: 64,
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          }),
        ),
        portalLogoImageFile: Type.Optional(
          Type.Object(
            {
              data: Type.Optional(
                Type.Intersect([
                  ImageFileDataSchema,
                  Type.Any({
                    description:
                      'The image file contents, represented as a base64-encoded string. The file size must be less than 1 MB.',
                  }),
                ]),
              ),
              type: Type.Optional(
                Type.Intersect([
                  ImageFileTypeSchema,
                  Type.Any({ description: 'The file type of the image.' }),
                ]),
              ),
            },
            { description: 'Contains an image file.' },
          ),
        ),
        roleArn: Type.String({
          pattern: '.*',
          minLength: 1,
          maxLength: 1600,
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
        tags: Type.Optional(
          Type.Record(Type.String(), TagValueSchema, {
            minProperties: 1,
            maxProperties: 50,
            description:
              'A list of key-value pairs that contain metadata for the portal. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/tag-resources.html">Tagging your IoT SiteWise resources</a> in the <i>IoT SiteWise User Guide</i>.',
          }),
        ),
        portalAuthMode: Type.Optional(
          Type.Union([Type.Literal('IAM'), Type.Literal('SSO')], {
            description:
              '<p>The service to use to authenticate users to the portal. Choose from the following options:</p> <ul> <li> <p> <code>SSO</code> – The portal uses IAM Identity Center (successor to Single Sign-On) to authenticate users and manage user permissions. Before you can create a portal that uses IAM Identity Center, you must enable IAM Identity Center. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-get-started.html#mon-gs-sso">Enabling IAM Identity Center</a> in the <i>IoT SiteWise User Guide</i>. This option is only available in Amazon Web Services Regions other than the China Regions.</p> </li> <li> <p> <code>IAM</code> – The portal uses Identity and Access Management to authenticate users and manage user permissions.</p> </li> </ul> <p>You can\'t change this value after you create a portal.</p> <p>Default: <code>SSO</code> </p>',
          }),
        ),
        notificationSenderEmail: Type.Optional(
          Type.String({
            pattern: '[^@]+@[^@]+',
            minLength: 1,
            maxLength: 255,
            description:
              '<p>The email address that sends alarm notifications.</p> <important> <p>If you use the <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">IoT Events managed Lambda function</a> to manage your emails, you must <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/verify-email-addresses.html">verify the sender email address in Amazon SES</a>.</p> </important>',
          }),
        ),
        alarms: Type.Optional(
          Type.Object(
            {
              alarmRoleArn: Type.Optional(
                Type.Intersect([
                  ARNSchema,
                  Type.Any({
                    description:
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
                  }),
                ]),
              ),
              notificationLambdaArn: Type.Optional(
                Type.Intersect([
                  ARNSchema,
                  Type.Any({
                    description:
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portals/:portalId',
    tbValidator(
      'param',
      Type.Object({
        portalId: Type.String({
          pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/portals/:portalId',
    tbValidator(
      'param',
      Type.Object({
        portalId: Type.String({
          pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        portalName: Type.String({
          pattern: '[^\\u0000-\\u001F\\u007F]+',
          minLength: 1,
          maxLength: 256,
          description: 'A new friendly name for the portal.',
        }),
        portalDescription: Type.Optional(
          Type.String({
            pattern: '[^\\u0000-\\u001F\\u007F]+',
            minLength: 1,
            maxLength: 2048,
            description: 'A new description for the portal.',
          }),
        ),
        portalContactEmail: Type.String({
          pattern: '[^@]+@[^@]+',
          minLength: 1,
          maxLength: 255,
          description: "The Amazon Web Services administrator's contact email address.",
        }),
        portalLogoImage: Type.Optional(
          Type.Object(
            {
              id: Type.Optional(
                Type.Intersect([
                  IDSchema,
                  Type.Any({
                    description:
                      'The ID of an existing image. Specify this parameter to keep an existing image.',
                  }),
                ]),
              ),
              file: Type.Optional(ImageFileSchema),
            },
            {
              description:
                '<p>Contains an image that is one of the following:</p> <ul> <li> <p>An image file. Choose this option to upload a new image.</p> </li> <li> <p>The ID of an existing image. Choose this option to keep an existing image.</p> </li> </ul>',
            },
          ),
        ),
        roleArn: Type.String({
          pattern: '.*',
          minLength: 1,
          maxLength: 1600,
          description:
            'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of a service role that allows the portal\'s users to access your IoT SiteWise resources on your behalf. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/userguide/monitor-service-role.html">Using service roles for IoT SiteWise Monitor</a> in the <i>IoT SiteWise User Guide</i>.',
        }),
        clientToken: Type.Optional(
          Type.String({
            pattern: '\\S{36,64}',
            minLength: 36,
            maxLength: 64,
            description:
              "A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required.",
          }),
        ),
        notificationSenderEmail: Type.Optional(
          Type.String({
            pattern: '[^@]+@[^@]+',
            minLength: 1,
            maxLength: 255,
            description: 'The email address that sends alarm notifications.',
          }),
        ),
        alarms: Type.Optional(
          Type.Object(
            {
              alarmRoleArn: Type.Optional(
                Type.Intersect([
                  ARNSchema,
                  Type.Any({
                    description:
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the IAM role that allows the alarm to perform actions and access Amazon Web Services resources and services, such as IoT Events.',
                  }),
                ]),
              ),
              notificationLambdaArn: Type.Optional(
                Type.Intersect([
                  ARNSchema,
                  Type.Any({
                    description:
                      'The <a href="https://docs.aws.amazon.com/general/latest/gr/aws-arns-and-namespaces.html">ARN</a> of the Lambda function that manages alarm notifications. For more information, see <a href="https://docs.aws.amazon.com/iotevents/latest/developerguide/lambda-support.html">Managing alarm notifications</a> in the <i>IoT Events Developer Guide</i>.',
                  }),
                ]),
              ),
            },
            {
              description:
                'Contains the configuration information of an alarm created in an IoT SiteWise Monitor portal. You can use the alarm to monitor an asset property and get notified when the asset property value is outside a specified range. For more information, see <a href="https://docs.aws.amazon.com/iot-sitewise/latest/appguide/monitor-alarms.html">Monitoring with alarms</a> in the <i>IoT SiteWise Application Guide</i>.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/portals/:portalId',
    tbValidator(
      'param',
      Type.Object({
        portalId: Type.String({
          pattern: '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$',
          minLength: 36,
          maxLength: 36,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({ pattern: '\\S{36,64}', minLength: 36, maxLength: 64 }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
