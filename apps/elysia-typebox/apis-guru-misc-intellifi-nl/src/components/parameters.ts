import { t } from 'elysia'
import {
  CodeHexSchema,
  EventTopicActionSchema,
  EventTopicResourceTypeSchema,
  IdReadOnlySchema,
  IsOnlineSchema,
  ItemProtocolSchema,
  ItemTypeSchema,
  LabelSchema,
  LocationRuleTypeSchema,
  MoveCountSchema,
  NameSchema,
  ProximitySchema,
  RequestCounterSchema,
  RuleEnabledSchema,
  SerialNumberSchema,
  TechnologySchema,
  TimeCreatedSchema,
  TimeExpireSchema,
  TimeMovedSchema,
  TimeUpdatedSchema,
} from './schemas'

export const AfterParamsSchema = t.Date()

export const AfterCodeParamsSchema = t.String()

export const AfterIdParamsSchema = t.String()

export const BeforeParamsSchema = t.String()

export const BeforeCodeParamsSchema = t.String()

export const BeforeIdParamsSchema = t.String()

export const CodeHexParamsSchema = CodeHexSchema

export const FromParamsSchema = t.String()

export const FromCodeParamsSchema = t.String()

export const FromIdParamsSchema = t.String()

export const IdParamsSchema = IdReadOnlySchema

export const IdOnlyParamsSchema = t.Boolean({ default: false })

export const IsOnlineParamsSchema = IsOnlineSchema

export const IsPresentParamsSchema = t.Boolean()

export const ItemParamsSchema = IdReadOnlySchema

export const LabelParamsSchema = LabelSchema

export const LimitParamsSchema = t.Integer({ maximum: 9007199254740991, default: 100 })

export const LocationParamsSchema = IdReadOnlySchema

export const LocationRuleTypeParamsSchema = LocationRuleTypeSchema

export const MetadataParamsSchema = t.String()

export const MoveCountParamsSchema = MoveCountSchema

export const NameParamsSchema = NameSchema

export const PathIdParamsSchema = t.String()

export const PopulateParamsSchema = t.String()

export const ProtocolParamsSchema = ItemProtocolSchema

export const ProximityParamsSchema = ProximitySchema

export const RequestCounterParamsSchema = RequestCounterSchema

export const ResultsOnlyParamsSchema = t.Boolean({ default: false })

export const RuleEnabledParamsSchema = RuleEnabledSchema

export const SelectParamsSchema = t.String()

export const SerialNumberParamsSchema = SerialNumberSchema

export const SetsParamsSchema = IdReadOnlySchema

export const SortParamsSchema = t.String({ default: '-id' })

export const TechnologyParamsSchema = TechnologySchema

export const TextParamsSchema = t.String()

export const TimeCreatedParamsSchema = TimeCreatedSchema

export const TimeEventParamsSchema = TimeExpireSchema

export const TimeExpireParamsSchema = TimeExpireSchema

export const TimeLastPresentParamsSchema = t.String()

export const TimeMovedParamsSchema = TimeMovedSchema

export const TimeUpdatedParamsSchema = TimeUpdatedSchema

export const TimeoutSParamsSchema = t.Number()

export const TopicActionParamsSchema = EventTopicActionSchema

export const TopicResourceParamsSchema = IdReadOnlySchema

export const TopicResourceTypeParamsSchema = EventTopicResourceTypeSchema

export const TypeParamsSchema = ItemTypeSchema

export const UntilParamsSchema = t.String()

export const UntilCodeParamsSchema = t.String()

export const UntilIdParamsSchema = t.String()
