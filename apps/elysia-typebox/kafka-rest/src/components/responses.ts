import { t } from 'elysia'
import {
  AclDataListSchema,
  AclDataSchema,
  BrokerConfigDataListSchema,
  BrokerConfigDataSchema,
  BrokerDataListSchema,
  BrokerDataSchema,
  ClusterConfigDataListSchema,
  ClusterConfigDataSchema,
  ClusterDataListSchema,
  ClusterDataSchema,
  ConsumerAssignmentDataListSchema,
  ConsumerAssignmentDataSchema,
  ConsumerDataListSchema,
  ConsumerDataSchema,
  ConsumerGroupDataListSchema,
  ConsumerGroupDataSchema,
  ConsumerGroupLagSummaryDataSchema,
  ConsumerLagDataListSchema,
  ConsumerLagDataSchema,
  ErrorSchema,
  PartitionDataListSchema,
  PartitionDataSchema,
  PartitionWithOffsetsDataSchema,
  ProduceBatchResponseSchema,
  ProduceResponseSchema,
  ReassignmentDataListSchema,
  ReassignmentDataSchema,
  ReplicaDataListSchema,
  ReplicaDataSchema,
  TopicConfigDataListSchema,
  TopicConfigDataSchema,
  TopicDataListSchema,
  TopicDataSchema,
} from './schemas'

export const CreateTopicResponseResponseSchema = TopicDataSchema

export const DeleteAclsResponseResponseSchema = t.Object({ data: t.Array(AclDataSchema) })

export const GetBrokerConfigResponseResponseSchema = BrokerConfigDataSchema

export const GetBrokerResponseResponseSchema = BrokerDataSchema

export const GetClusterConfigResponseResponseSchema = ClusterConfigDataSchema

export const GetClusterResponseResponseSchema = ClusterDataSchema

export const GetConsumerAssignmentResponseResponseSchema = ConsumerAssignmentDataSchema

export const GetConsumerGroupResponseResponseSchema = ConsumerGroupDataSchema

export const GetConsumerGroupLagSummaryResponseResponseSchema = ConsumerGroupLagSummaryDataSchema

export const GetConsumerLagResponseResponseSchema = ConsumerLagDataSchema

export const GetConsumerResponseResponseSchema = ConsumerDataSchema

export const GetPartitionResponseResponseSchema = PartitionDataSchema

export const GetReassignmentResponseResponseSchema = ReassignmentDataSchema

export const GetReplicaResponseResponseSchema = ReplicaDataSchema

export const GetTopicConfigResponseResponseSchema = TopicConfigDataSchema

export const GetTopicResponseResponseSchema = TopicDataSchema

export const ListAllReassignmentsResponseResponseSchema = ReassignmentDataListSchema

export const ListBrokerConfigsResponseResponseSchema = BrokerConfigDataListSchema

export const ListBrokersResponseResponseSchema = BrokerDataListSchema

export const ListClusterConfigsResponseResponseSchema = ClusterConfigDataListSchema

export const ListClustersResponseResponseSchema = ClusterDataListSchema

export const ListConsumerAssignmentsResponseResponseSchema = ConsumerAssignmentDataListSchema

export const ListConsumerGroupsResponseResponseSchema = ConsumerGroupDataListSchema

export const ListConsumerLagsResponseResponseSchema = ConsumerLagDataListSchema

export const ListConsumersResponseResponseSchema = ConsumerDataListSchema

export const ListPartitionOffsetsResponseResponseSchema = PartitionWithOffsetsDataSchema

export const ListPartitionsResponseResponseSchema = PartitionDataListSchema

export const ListReplicasResponseResponseSchema = ReplicaDataListSchema

export const ListTopicConfigsResponseResponseSchema = TopicConfigDataListSchema

export const ListTopicsResponseResponseSchema = TopicDataListSchema

export const ProduceBatchResponseResponseSchema = ProduceBatchResponseSchema

export const ProduceResponseResponseSchema = ProduceResponseSchema

export const SearchAclsResponseResponseSchema = AclDataListSchema

export const SearchReassignmentsByTopicResponseResponseSchema = ReassignmentDataListSchema

export const SearchReplicasByBrokerResponseResponseSchema = ReplicaDataListSchema

export const BadRequestErrorResponseResponseSchema = ErrorSchema

export const BadRequestErrorResponseCreateAclsResponseSchema = ErrorSchema

export const BadRequestErrorResponseCreateTopicResponseSchema = ErrorSchema

export const BadRequestErrorResponseDeleteAclsResponseSchema = ErrorSchema

export const BadRequestErrorResponseProduceRecordsResponseSchema = ErrorSchema

export const UnprocessableEntityProduceRecordResponseSchema = ErrorSchema

export const BadRequestErrorResponseUpdatePartitionCountTopicResponseSchema = ErrorSchema

export const UnauthorizedErrorResponseResponseSchema = ErrorSchema

export const ForbiddenErrorResponseResponseSchema = ErrorSchema

export const NotFoundErrorResponseResponseSchema = ErrorSchema

export const TooManyRequestsErrorResponseResponseSchema = t.Void()

export const RequestEntityTooLargeErrorResponseResponseSchema = ErrorSchema

export const UnsupportedMediaTypeErrorResponseResponseSchema = ErrorSchema

export const ServerErrorResponseResponseSchema = ErrorSchema
