import { Elysia } from 'elysia'
import {
  ScriptSchema,
  ScriptCborSchema,
  ScriptDatumSchema,
  ScriptDatumCborSchema,
  ScriptJsonSchema,
  ScriptRedeemersSchema,
  ScriptUtxosSchema,
  ScriptsSchema,
} from '../../components/schemas'
import { ScriptsModel } from './model'

export const scripts = new Elysia()
  .model({
    Script: ScriptSchema,
    ScriptCbor: ScriptCborSchema,
    ScriptDatum: ScriptDatumSchema,
    ScriptDatumCbor: ScriptDatumCborSchema,
    ScriptJson: ScriptJsonSchema,
    ScriptRedeemers: ScriptRedeemersSchema,
    ScriptUtxos: ScriptUtxosSchema,
    Scripts: ScriptsSchema,
  })
  .get('/scripts', ({ query }) => { throw new Error('Not implemented') }, {
    query: ScriptsModel.getScriptsQuery,
    response: {
      200: 'Scripts',
      400: ScriptsModel.getScriptsResponse400,
      403: ScriptsModel.getScriptsResponse403,
      404: ScriptsModel.getScriptsResponse404,
      418: ScriptsModel.getScriptsResponse418,
      429: ScriptsModel.getScriptsResponse429,
      500: ScriptsModel.getScriptsResponse500,
    },
    detail: {
      tags: ['Cardano » Scripts'],
      summary: 'Scripts',
      description: 'List of scripts.',
      operationId: 'getScripts',
    },
  })
  .get('/scripts/:script_hash', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.getScriptsByScript_hashParams,
    response: {
      200: 'Script',
      400: ScriptsModel.getScriptsByScript_hashResponse400,
      403: ScriptsModel.getScriptsByScript_hashResponse403,
      404: ScriptsModel.getScriptsByScript_hashResponse404,
      418: ScriptsModel.getScriptsByScript_hashResponse418,
      429: ScriptsModel.getScriptsByScript_hashResponse429,
      500: ScriptsModel.getScriptsByScript_hashResponse500,
    },
    detail: {
      tags: ['Cardano » Scripts'],
      summary: 'Specific script',
      description: 'Information about a specific script',
      operationId: 'getScriptsByScript_hash',
    },
  })
  .get('/scripts/:script_hash/json', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.getScriptsByScript_hashJsonParams,
    response: {
      200: 'ScriptJson',
      400: ScriptsModel.getScriptsByScript_hashJsonResponse400,
      403: ScriptsModel.getScriptsByScript_hashJsonResponse403,
      404: ScriptsModel.getScriptsByScript_hashJsonResponse404,
      418: ScriptsModel.getScriptsByScript_hashJsonResponse418,
      429: ScriptsModel.getScriptsByScript_hashJsonResponse429,
      500: ScriptsModel.getScriptsByScript_hashJsonResponse500,
    },
    detail: {
      tags: ['Cardano » Scripts'],
      summary: 'Script JSON',
      description: 'JSON representation of a `timelock` script',
      operationId: 'getScriptsByScript_hashJson',
    },
  })
  .get('/scripts/:script_hash/cbor', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.getScriptsByScript_hashCborParams,
    response: {
      200: 'ScriptCbor',
      400: ScriptsModel.getScriptsByScript_hashCborResponse400,
      403: ScriptsModel.getScriptsByScript_hashCborResponse403,
      404: ScriptsModel.getScriptsByScript_hashCborResponse404,
      418: ScriptsModel.getScriptsByScript_hashCborResponse418,
      429: ScriptsModel.getScriptsByScript_hashCborResponse429,
      500: ScriptsModel.getScriptsByScript_hashCborResponse500,
    },
    detail: {
      tags: ['Cardano » Scripts'],
      summary: 'Script CBOR',
      description: 'CBOR representation of a `plutus` script',
      operationId: 'getScriptsByScript_hashCbor',
    },
  })
  .get('/scripts/:script_hash/redeemers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.getScriptsByScript_hashRedeemersParams,
    query: ScriptsModel.getScriptsByScript_hashRedeemersQuery,
    response: {
      200: 'ScriptRedeemers',
      400: ScriptsModel.getScriptsByScript_hashRedeemersResponse400,
      403: ScriptsModel.getScriptsByScript_hashRedeemersResponse403,
      404: ScriptsModel.getScriptsByScript_hashRedeemersResponse404,
      418: ScriptsModel.getScriptsByScript_hashRedeemersResponse418,
      429: ScriptsModel.getScriptsByScript_hashRedeemersResponse429,
      500: ScriptsModel.getScriptsByScript_hashRedeemersResponse500,
    },
    detail: {
      tags: ['Cardano » Scripts'],
      summary: 'Redeemers of a specific script',
      description: 'List of redeemers of a specific script',
      operationId: 'getScriptsByScript_hashRedeemers',
    },
  })
  .get('/scripts/:script_hash/utxos', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.getScriptsByScript_hashUtxosParams,
    query: ScriptsModel.getScriptsByScript_hashUtxosQuery,
    response: {
      200: 'ScriptUtxos',
      400: ScriptsModel.getScriptsByScript_hashUtxosResponse400,
      403: ScriptsModel.getScriptsByScript_hashUtxosResponse403,
      404: ScriptsModel.getScriptsByScript_hashUtxosResponse404,
      418: ScriptsModel.getScriptsByScript_hashUtxosResponse418,
      429: ScriptsModel.getScriptsByScript_hashUtxosResponse429,
      500: ScriptsModel.getScriptsByScript_hashUtxosResponse500,
    },
    detail: {
      tags: ['Cardano » Scripts'],
      summary: 'UTXOs holding the script as a reference script',
      description:
        'List of UTXOs that hold the given script as a reference script (CIP-33).\nThese outputs can be used as reference inputs (CIP-31) in a transaction to\nexecute the script without including its full bytes. A single script may be\nheld by multiple UTXOs, potentially at different addresses.\n',
      operationId: 'getScriptsByScript_hashUtxos',
    },
  })
  .get('/scripts/datum/:datum_hash', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.getScriptsDatumByDatum_hashParams,
    response: {
      200: 'ScriptDatum',
      400: ScriptsModel.getScriptsDatumByDatum_hashResponse400,
      403: ScriptsModel.getScriptsDatumByDatum_hashResponse403,
      404: ScriptsModel.getScriptsDatumByDatum_hashResponse404,
      418: ScriptsModel.getScriptsDatumByDatum_hashResponse418,
      429: ScriptsModel.getScriptsDatumByDatum_hashResponse429,
      500: ScriptsModel.getScriptsDatumByDatum_hashResponse500,
    },
    detail: {
      tags: ['Cardano » Scripts'],
      summary: 'Datum value',
      description: 'Query JSON value of a datum by its hash',
      operationId: 'getScriptsDatumByDatum_hash',
    },
  })
  .get('/scripts/datum/:datum_hash/cbor', ({ params }) => { throw new Error('Not implemented') }, {
    params: ScriptsModel.getScriptsDatumByDatum_hashCborParams,
    response: {
      200: 'ScriptDatumCbor',
      400: ScriptsModel.getScriptsDatumByDatum_hashCborResponse400,
      403: ScriptsModel.getScriptsDatumByDatum_hashCborResponse403,
      404: ScriptsModel.getScriptsDatumByDatum_hashCborResponse404,
      418: ScriptsModel.getScriptsDatumByDatum_hashCborResponse418,
      429: ScriptsModel.getScriptsDatumByDatum_hashCborResponse429,
      500: ScriptsModel.getScriptsDatumByDatum_hashCborResponse500,
    },
    detail: {
      tags: ['Cardano » Scripts'],
      summary: 'Datum CBOR value',
      description: 'Query CBOR serialised datum by its hash',
      operationId: 'getScriptsDatumByDatum_hashCbor',
    },
  })
