import { t } from 'elysia'
import {
  AclOperationSchema,
  AclPatternTypeSchema,
  AclPermissionSchema,
  AclResourceTypeSchema,
} from './schemas'

export const AclHostParamsSchema = t.String()

export const AclOperationParamsSchema = AclOperationSchema

export const AclOperationRequiredParamsSchema = AclOperationSchema

export const AclPatternTypeParamsSchema = AclPatternTypeSchema

export const AclPatternTypeRequiredParamsSchema = AclPatternTypeSchema

export const AclPermissionParamsSchema = AclPermissionSchema

export const AclPermissionRequiredParamsSchema = AclPermissionSchema

export const AclPrincipalParamsSchema = t.String()

export const AclResourceNameParamsSchema = t.String()

export const AclResourceTypeParamsSchema = AclResourceTypeSchema

export const AclResourceTypeRequiredParamsSchema = AclResourceTypeSchema

export const BrokerIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const ClusterIdParamsSchema = t.String()

export const ConfigNameParamsSchema = t.String()

export const ConsumerGroupIdParamsSchema = t.String()

export const ConsumerIdParamsSchema = t.String()

export const IncludeAuthorizedOperationsParamsSchema = t.Boolean()

export const OffsetTypeParamsSchema = t.String()

export const PartitionIdParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const TopicNameParamsSchema = t.String()
