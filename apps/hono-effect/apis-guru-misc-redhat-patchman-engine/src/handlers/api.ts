import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { ControllersSystemsAdvisoriesRequestSchema } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/patch/v1/advisories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'id',
              'name',
              'advisory_type',
              'synopsis',
              'public_date',
              'applicable_systems',
            ]),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[public_date]': Schema.optionalKey(Schema.String),
          'filter[synopsis]': Schema.optionalKey(Schema.String),
          'filter[advisory_type]': Schema.optionalKey(Schema.String),
          'filter[severity]': Schema.optionalKey(Schema.String),
          'filter[applicable_systems]': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ advisory_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/advisories/:advisory_id/systems',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ advisory_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'id',
              'display_name',
              'last_evaluation',
              'last_upload',
              'rhsa_count',
              'rhba_count',
              'rhea_count',
              'other_count',
              'stale',
            ]),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[insights_id]': Schema.optionalKey(Schema.String),
          'filter[display_name]': Schema.optionalKey(Schema.String),
          'filter[last_evaluation]': Schema.optionalKey(Schema.String),
          'filter[last_upload]': Schema.optionalKey(Schema.String),
          'filter[rhsa_count]': Schema.optionalKey(Schema.String),
          'filter[rhba_count]': Schema.optionalKey(Schema.String),
          'filter[rhea_count]': Schema.optionalKey(Schema.String),
          'filter[other_count]': Schema.optionalKey(Schema.String),
          'filter[stale]': Schema.optionalKey(Schema.String),
          'filter[stale_timestamp]': Schema.optionalKey(Schema.String),
          'filter[stale_warning_timestamp]': Schema.optionalKey(Schema.String),
          'filter[culled_timestamp]': Schema.optionalKey(Schema.String),
          'filter[created]': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/advisories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[public_date]': Schema.optionalKey(Schema.String),
          'filter[synopsis]': Schema.optionalKey(Schema.String),
          'filter[advisory_type]': Schema.optionalKey(Schema.String),
          'filter[severity]': Schema.optionalKey(Schema.String),
          'filter[applicable_systems]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/advisories/:advisory_id/systems',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ advisory_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[display_name]': Schema.optionalKey(Schema.String),
          'filter[last_evaluation]': Schema.optionalKey(Schema.String),
          'filter[last_upload]': Schema.optionalKey(Schema.String),
          'filter[rhsa_count]': Schema.optionalKey(Schema.String),
          'filter[rhba_count]': Schema.optionalKey(Schema.String),
          'filter[rhea_count]': Schema.optionalKey(Schema.String),
          'filter[other_count]': Schema.optionalKey(Schema.String),
          'filter[stale]': Schema.optionalKey(Schema.String),
          'filter[packages_installed]': Schema.optionalKey(Schema.String),
          'filter[packages_updatable]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/packages',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort: Schema.optionalKey(
            Schema.Literals(['id', 'name', 'systems_installed', 'systems_updatable']),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[systems_installed]': Schema.optionalKey(Schema.String),
          'filter[systems_updatable]': Schema.optionalKey(Schema.String),
          'filter[summary]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/packages/:package_name/systems',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/systems',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[display_name]': Schema.optionalKey(Schema.String),
          'filter[last_evaluation]': Schema.optionalKey(Schema.String),
          'filter[last_upload]': Schema.optionalKey(Schema.String),
          'filter[rhsa_count]': Schema.optionalKey(Schema.String),
          'filter[rhba_count]': Schema.optionalKey(Schema.String),
          'filter[rhea_count]': Schema.optionalKey(Schema.String),
          'filter[other_count]': Schema.optionalKey(Schema.String),
          'filter[stale]': Schema.optionalKey(Schema.String),
          'filter[packages_installed]': Schema.optionalKey(Schema.String),
          'filter[packages_updatable]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/systems/:inventory_id/advisories',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[public_date]': Schema.optionalKey(Schema.String),
          'filter[synopsis]': Schema.optionalKey(Schema.String),
          'filter[advisory_type]': Schema.optionalKey(Schema.String),
          'filter[severity]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/export/systems/:inventory_id/packages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[evra]': Schema.optionalKey(Schema.String),
          'filter[summary]': Schema.optionalKey(Schema.String),
          'filter[updatable]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['id', 'name', 'systems_installed', 'systems_updatable']),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[systems_installed]': Schema.optionalKey(Schema.String),
          'filter[systems_updatable]': Schema.optionalKey(Schema.String),
          'filter[summary]': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name/systems',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/packages/:package_name/versions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(
            Schema.Literals([
              'id',
              'display_name',
              'last_evaluation',
              'last_upload',
              'rhsa_count',
              'rhba_count',
              'rhea_count',
              'other_count',
              'stale',
              'packages_installed',
              'packages_updatable',
            ]),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[insights_id]': Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[display_name]': Schema.optionalKey(Schema.String),
          'filter[last_evaluation]': Schema.optionalKey(Schema.String),
          'filter[last_upload]': Schema.optionalKey(Schema.String),
          'filter[rhsa_count]': Schema.optionalKey(Schema.String),
          'filter[rhba_count]': Schema.optionalKey(Schema.String),
          'filter[rhea_count]': Schema.optionalKey(Schema.String),
          'filter[other_count]': Schema.optionalKey(Schema.String),
          'filter[stale]': Schema.optionalKey(Schema.String),
          'filter[packages_installed]': Schema.optionalKey(Schema.String),
          'filter[packages_updatable]': Schema.optionalKey(Schema.String),
          'filter[stale_timestamp]': Schema.optionalKey(Schema.String),
          'filter[stale_warning_timestamp]': Schema.optionalKey(Schema.String),
          'filter[culled_timestamp]': Schema.optionalKey(Schema.String),
          'filter[created]': Schema.optionalKey(Schema.String),
          tags: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
          'filter[system_profile][sap_sids][in]': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/patch/v1/systems/:inventory_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/advisories',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['id', 'name', 'type', 'synopsis', 'public_date']),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[id]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[public_date]': Schema.optionalKey(Schema.String),
          'filter[synopsis]': Schema.optionalKey(Schema.String),
          'filter[advisory_type]': Schema.optionalKey(Schema.String),
          'filter[severity]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/patch/v1/systems/:inventory_id/packages',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt()),
          ),
          search: Schema.optionalKey(Schema.String),
          'filter[name]': Schema.optionalKey(Schema.String),
          'filter[description]': Schema.optionalKey(Schema.String),
          'filter[evra]': Schema.optionalKey(Schema.String),
          'filter[summary]': Schema.optionalKey(Schema.String),
          'filter[updatable]': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patch/v1/views/advisories/systems',
    sValidator('json', Schema.toStandardSchemaV1(ControllersSystemsAdvisoriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/patch/v1/views/systems/advisories',
    sValidator('json', Schema.toStandardSchemaV1(ControllersSystemsAdvisoriesRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
