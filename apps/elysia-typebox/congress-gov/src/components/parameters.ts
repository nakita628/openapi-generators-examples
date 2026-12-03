import { t } from 'elysia'

export const FormatParamsSchema = t.UnionEnum(['xml', 'json'], { default: 'xml' })

export const OffsetParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const LimitParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const FromDateTimeParamsSchema = t.String()

export const ToDateTimeParamsSchema = t.String()

export const SortParamsSchema = t.String()

export const CongressParamsSchema = t.Integer({ format: 'int32', minimum: 1, maximum: 119 })

export const BillTypeParamsSchema = t.UnionEnum(
  ['hr', 's', 'hjres', 'sjres', 'hconres', 'sconres', 'hres', 'sres'],
  { default: undefined },
)

export const BillNumberParamsSchema = t.Integer({ minimum: 1, maximum: 9007199254740991 })

export const LawTypeParamsSchema = t.String()

export const LawNumberParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const AmendmentTypeParamsSchema = t.String()

export const AmendmentNumberParamsSchema = t.String()

export const CurrentMemberParamsSchema = t.Boolean({ example: true })

export const BioguideIdParamsSchema = t.String()

export const StateCodeParamsSchema = t.String()

export const DistrictParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const SessionParamsSchema = t.UnionEnum([1, 2], { default: undefined })

export const VoteNumberParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const HousechamberParamsSchema = t.String({ default: 'house' })

export const SenatechamberParamsSchema = t.String({ default: 'senate' })

export const ChamberParamsSchema = t.UnionEnum(['house', 'senate', 'joint'], { default: undefined })

export const CommitteeCodeParamsSchema = t.String()

export const ConferenceParamsSchema = t.Boolean({ example: true })

export const ReportTypeParamsSchema = t.UnionEnum(['hrpt', 'srpt', 'erpt'], { default: undefined })

export const ReportNumberParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const CrsReportNumberParamsSchema = t.String()

export const JacketNumberParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const EventIdParamsSchema = t.String()

export const YParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const MParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const DParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const VolumeNumberParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const IssueNumberParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const YearParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const MonthParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const DayParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const CommunicationTypeParamsSchema = t.UnionEnum(['ec', 'ml', 'pm', 'pt'], {
  default: undefined,
})

export const SenateCommunicationTypeParamsSchema = t.UnionEnum(['ec', 'pm', 'pom'], {
  default: undefined,
})

export const CommunicationNumberParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const RequirementNumberParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const NominationNumberParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const OrdinalParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const TreatyNumberParamsSchema = t.Integer({ maximum: 9007199254740991 })

export const TreatySuffixParamsSchema = t.String()
