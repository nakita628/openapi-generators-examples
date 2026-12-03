import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const EmptySchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
    ),
  ),
  v.metadata({ ref: 'Empty' }),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const OutputConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        destination: v.pipe(
          v.string(),
          v.description(
            'The destination for writing trace data. Supported formats include: "bigquery.googleapis.com/projects/[PROJECT_ID]/datasets/[DATASET]"',
          ),
        ),
      }),
    ),
    v.description('OutputConfig contains a destination for writing trace data.'),
  ),
  v.metadata({ ref: 'OutputConfig' }),
)

export type OutputConfig = v.InferOutput<typeof OutputConfigSchema>

export const TraceSinkSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        name: v.pipe(
          v.string(),
          v.description(
            'Required. The canonical sink resource name, unique within the project. Must be of the form: projects/[PROJECT_NUMBER]/traceSinks/[SINK_ID]. E.g.: `"projects/12345/traceSinks/my-project-trace-sink"`. Sink identifiers are limited to 256 characters and can include only the following characters: upper and lower-case alphanumeric characters, underscores, hyphens, and periods.',
          ),
        ),
        outputConfig: v.pipe(
          OutputConfigSchema,
          v.description('Required. The export destination.'),
        ),
        writerIdentity: v.pipe(
          v.string(),
          v.description(
            'Output only. A service account name for exporting the data. This field is set by sinks.create and sinks.update. The service account will need to be granted write access to the destination specified in the output configuration, see [Granting access for a resource](/iam/docs/granting-roles-to-service-accounts#granting_access_to_a_service_account_for_a_resource). To create tables and to write data, this account needs the `dataEditor` role. Read more about roles in the [BigQuery documentation](https://cloud.google.com/bigquery/docs/access-control). E.g.: "service-00000001@00000002.iam.gserviceaccount.com"',
          ),
          v.metadata({ readOnly: true }),
        ),
      }),
    ),
    v.description(
      'Describes a sink used to export traces to a BigQuery dataset. The sink must be created within a project.',
    ),
  ),
  v.metadata({ ref: 'TraceSink' }),
)

export type TraceSink = v.InferOutput<typeof TraceSinkSchema>

export const ListTraceSinksResponseSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        nextPageToken: v.pipe(
          v.string(),
          v.description(
            'A paginated response where more pages might be available has `next_page_token` set. To get the next set of results, call the same method again using the value of `next_page_token` as `page_token`.',
          ),
        ),
        sinks: v.pipe(v.array(TraceSinkSchema), v.description('A list of sinks.')),
      }),
    ),
    v.description('Result returned from `ListTraceSinks`.'),
  ),
  v.metadata({ ref: 'ListTraceSinksResponse' }),
)

export type ListTraceSinksResponse = v.InferOutput<typeof ListTraceSinksResponseSchema>

export const XgafvParamsSchema = resolver(v.picklist(['1', '2']))
export const AccessTokenParamsSchema = resolver(v.string())
export const AltParamsSchema = resolver(v.picklist(['json', 'media', 'proto']))
export const CallbackParamsSchema = resolver(v.string())
export const FieldsParamsSchema = resolver(v.string())
export const KeyParamsSchema = resolver(v.string())
export const OauthTokenParamsSchema = resolver(v.string())
export const PrettyPrintParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const QuotaUserParamsSchema = resolver(v.string())
export const UploadTypeParamsSchema = resolver(v.string())
export const UploadProtocolParamsSchema = resolver(v.string())

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/trace.append':
          'Write Trace data for a project or application',
        'https://www.googleapis.com/auth/trace.readonly':
          'Read Trace data for a project or application',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/cloud-platform':
          'See, edit, configure, and delete your Google Cloud data and see the email address for your Google Account.',
        'https://www.googleapis.com/auth/trace.append':
          'Write Trace data for a project or application',
        'https://www.googleapis.com/auth/trace.readonly':
          'Read Trace data for a project or application',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}
