import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BooleanTypeSchema,
  ListSecretVersionIdsResponseSchema,
  SecretIdTypeSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetSecretsmanagerListSecretVersionIdsRouter = t.router({
  postXAmzTargetSecretsmanagerListSecretVersionIds: t.procedure
    .input(
      type({
        'MaxResults?': 'string',
        'NextToken?': 'string',
        SecretId: type(SecretIdTypeSchema).and(
          type('unknown').describe(
            '<p>The ARN or name of the secret whose versions you want to list.</p> <p>For an ARN, we recommend that you specify a complete ARN rather than a partial ARN. See <a href="https://docs.aws.amazon.com/secretsmanager/latest/userguide/troubleshoot.html#ARN_secretnamehyphen">Finding a secret from a partial ARN</a>.</p>',
          ),
        ),
        'IncludeDeprecated?': type(BooleanTypeSchema).and(
          type('unknown').describe(
            "Specifies whether to include versions of secrets that don't have any staging labels attached to them. Versions without staging labels are considered deprecated and are subject to deletion by Secrets Manager. By default, versions without staging labels aren't included.",
          ),
        ),
      }),
    )
    .output(ListSecretVersionIdsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
