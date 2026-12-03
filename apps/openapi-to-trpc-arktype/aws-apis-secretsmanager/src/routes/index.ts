import { initTRPC } from '@trpc/server'
import { XAmzTargetSecretsmanagerCancelRotateSecretRouter } from './x-amz-target-secretsmanager-cancel-rotate-secret'
import { XAmzTargetSecretsmanagerCreateSecretRouter } from './x-amz-target-secretsmanager-create-secret'
import { XAmzTargetSecretsmanagerDeleteResourcePolicyRouter } from './x-amz-target-secretsmanager-delete-resource-policy'
import { XAmzTargetSecretsmanagerDeleteSecretRouter } from './x-amz-target-secretsmanager-delete-secret'
import { XAmzTargetSecretsmanagerDescribeSecretRouter } from './x-amz-target-secretsmanager-describe-secret'
import { XAmzTargetSecretsmanagerGetRandomPasswordRouter } from './x-amz-target-secretsmanager-get-random-password'
import { XAmzTargetSecretsmanagerGetResourcePolicyRouter } from './x-amz-target-secretsmanager-get-resource-policy'
import { XAmzTargetSecretsmanagerGetSecretValueRouter } from './x-amz-target-secretsmanager-get-secret-value'
import { XAmzTargetSecretsmanagerListSecretVersionIdsRouter } from './x-amz-target-secretsmanager-list-secret-version-ids'
import { XAmzTargetSecretsmanagerListSecretsRouter } from './x-amz-target-secretsmanager-list-secrets'
import { XAmzTargetSecretsmanagerPutResourcePolicyRouter } from './x-amz-target-secretsmanager-put-resource-policy'
import { XAmzTargetSecretsmanagerPutSecretValueRouter } from './x-amz-target-secretsmanager-put-secret-value'
import { XAmzTargetSecretsmanagerRemoveRegionsFromReplicationRouter } from './x-amz-target-secretsmanager-remove-regions-from-replication'
import { XAmzTargetSecretsmanagerReplicateSecretToRegionsRouter } from './x-amz-target-secretsmanager-replicate-secret-to-regions'
import { XAmzTargetSecretsmanagerRestoreSecretRouter } from './x-amz-target-secretsmanager-restore-secret'
import { XAmzTargetSecretsmanagerRotateSecretRouter } from './x-amz-target-secretsmanager-rotate-secret'
import { XAmzTargetSecretsmanagerStopReplicationToReplicaRouter } from './x-amz-target-secretsmanager-stop-replication-to-replica'
import { XAmzTargetSecretsmanagerTagResourceRouter } from './x-amz-target-secretsmanager-tag-resource'
import { XAmzTargetSecretsmanagerUntagResourceRouter } from './x-amz-target-secretsmanager-untag-resource'
import { XAmzTargetSecretsmanagerUpdateSecretRouter } from './x-amz-target-secretsmanager-update-secret'
import { XAmzTargetSecretsmanagerUpdateSecretVersionStageRouter } from './x-amz-target-secretsmanager-update-secret-version-stage'
import { XAmzTargetSecretsmanagerValidateResourcePolicyRouter } from './x-amz-target-secretsmanager-validate-resource-policy'

const t = initTRPC.create()

export const appRouter = t.router({
  XAmzTargetSecretsmanagerCancelRotateSecret: XAmzTargetSecretsmanagerCancelRotateSecretRouter,
  XAmzTargetSecretsmanagerCreateSecret: XAmzTargetSecretsmanagerCreateSecretRouter,
  XAmzTargetSecretsmanagerDeleteResourcePolicy: XAmzTargetSecretsmanagerDeleteResourcePolicyRouter,
  XAmzTargetSecretsmanagerDeleteSecret: XAmzTargetSecretsmanagerDeleteSecretRouter,
  XAmzTargetSecretsmanagerDescribeSecret: XAmzTargetSecretsmanagerDescribeSecretRouter,
  XAmzTargetSecretsmanagerGetRandomPassword: XAmzTargetSecretsmanagerGetRandomPasswordRouter,
  XAmzTargetSecretsmanagerGetResourcePolicy: XAmzTargetSecretsmanagerGetResourcePolicyRouter,
  XAmzTargetSecretsmanagerGetSecretValue: XAmzTargetSecretsmanagerGetSecretValueRouter,
  XAmzTargetSecretsmanagerListSecretVersionIds: XAmzTargetSecretsmanagerListSecretVersionIdsRouter,
  XAmzTargetSecretsmanagerListSecrets: XAmzTargetSecretsmanagerListSecretsRouter,
  XAmzTargetSecretsmanagerPutResourcePolicy: XAmzTargetSecretsmanagerPutResourcePolicyRouter,
  XAmzTargetSecretsmanagerPutSecretValue: XAmzTargetSecretsmanagerPutSecretValueRouter,
  XAmzTargetSecretsmanagerRemoveRegionsFromReplication:
    XAmzTargetSecretsmanagerRemoveRegionsFromReplicationRouter,
  XAmzTargetSecretsmanagerReplicateSecretToRegions:
    XAmzTargetSecretsmanagerReplicateSecretToRegionsRouter,
  XAmzTargetSecretsmanagerRestoreSecret: XAmzTargetSecretsmanagerRestoreSecretRouter,
  XAmzTargetSecretsmanagerRotateSecret: XAmzTargetSecretsmanagerRotateSecretRouter,
  XAmzTargetSecretsmanagerStopReplicationToReplica:
    XAmzTargetSecretsmanagerStopReplicationToReplicaRouter,
  XAmzTargetSecretsmanagerTagResource: XAmzTargetSecretsmanagerTagResourceRouter,
  XAmzTargetSecretsmanagerUntagResource: XAmzTargetSecretsmanagerUntagResourceRouter,
  XAmzTargetSecretsmanagerUpdateSecret: XAmzTargetSecretsmanagerUpdateSecretRouter,
  XAmzTargetSecretsmanagerUpdateSecretVersionStage:
    XAmzTargetSecretsmanagerUpdateSecretVersionStageRouter,
  XAmzTargetSecretsmanagerValidateResourcePolicy:
    XAmzTargetSecretsmanagerValidateResourcePolicyRouter,
})
