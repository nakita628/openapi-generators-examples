import { t } from 'elysia'
import { ConsensusVersionSchema } from './schemas'

export const EthConsensusVersionHeaderSchema = ConsensusVersionSchema

export const EthExecutionPayloadBlindedHeaderSchema = t.Boolean()

export const EthExecutionPayloadValueHeaderSchema = t.Unknown()

export const EthConsensusBlockValueHeaderSchema = t.String({ example: '1' })

export const EthExecutionPayloadIncludedHeaderSchema = t.Boolean()
