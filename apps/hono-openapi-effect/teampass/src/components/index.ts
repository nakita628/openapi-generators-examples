import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ProblemSchema = Schema.Struct({
  type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('about:blank'))),
  title: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  detail: Schema.optionalKey(Schema.String),
  error: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      "RFC 9457 problem details; the legacy 'error' member duplicates 'detail' for backward compatibility.",
  })
  .annotate({ identifier: 'Problem' })

export type Problem = Schema.Schema.Type<typeof ProblemSchema>

export const CustomFieldSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  masked: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  value: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      "A custom field value attached to an item. Fields restricted via 'Restrict Visibility to' (categories.role_visibility) are omitted entirely for users holding none of the required roles; their value is never decrypted nor returned. No admin bypass.",
  })
  .annotate({ identifier: 'CustomField' })

export type CustomField = Schema.Schema.Type<typeof CustomFieldSchema>

export const ItemSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Monotonic revision of the item, bumped on every content change. Compare it against a cached copy to detect staleness; the larger value is the newer one.',
    }),
  ),
  revision_changed_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Unix UTC timestamp in seconds paired with revision. It changes on functional content revisions, never on reads or ciphertext-only rewrites; null means the date is unknown.',
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  pwd: Schema.optionalKey(Schema.String.annotate({ description: 'Decrypted password' })),
  url: Schema.optionalKey(Schema.String),
  login: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  viewed_no: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  fa_icon: Schema.optionalKey(Schema.NullOr(Schema.String)),
  inactif: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  perso: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id_tree: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  folder_label: Schema.optionalKey(Schema.NullOr(Schema.String)),
  path: Schema.optionalKey(Schema.String),
  totp: Schema.optionalKey(Schema.NullOr(Schema.String)),
  totp_algorithm: Schema.optionalKey(Schema.Literals(['sha1', 'sha256', 'sha512'])),
  totp_digits: Schema.optionalKey(Schema.Literals([6, 8])),
  totp_period: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(86400),
    ),
  ),
  favicon_url: Schema.optionalKey(Schema.NullOr(Schema.String)),
  tags: Schema.optionalKey(Schema.NullOr(Schema.String)),
  anyone_can_modify: Schema.optionalKey(
    Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String]),
  ),
  fields: Schema.optionalKey(Schema.Array(CustomFieldSchema)),
  renewal_period: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(36500),
    ).annotate({
      description:
        'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Ordinary renewal is inactive for all LAPR-linked items while the LAPR module is enabled.',
    }),
  ),
}).annotate({ identifier: 'Item' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const ItemSummarySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Monotonic revision of the item, bumped on every content change. Compare it against a cached copy to detect staleness; the larger value is the newer one.',
    }),
  ),
  revision_changed_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Unix UTC timestamp in seconds paired with revision; null when the date is unknown.',
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  login: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  folder_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  has_otp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  favicon_url: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'ItemSummary' })

export type ItemSummary = Schema.Schema.Type<typeof ItemSummarySchema>

export const ItemCreateBodySchema = Schema.Struct({
  label: Schema.String,
  folder_id: Schema.Number.check(Schema.isInt()),
  password: Schema.String,
  description: Schema.optionalKey(Schema.String),
  login: Schema.String,
  email: Schema.String,
  url: Schema.String,
  tags: Schema.String,
  anyone_can_modify: Schema.Number.check(Schema.isInt()),
  icon: Schema.optionalKey(Schema.String),
  totp: Schema.optionalKey(
    Schema.String.annotate({ description: 'Base32 secret or otpauth://totp provisioning URI' }),
  ),
  totp_algorithm: Schema.Literals(['sha1', 'sha256', 'sha512']).pipe(
    Schema.withDecodingDefault(Effect.succeed('sha1')),
  ),
  totp_digits: Schema.Literals([6, 8]).pipe(Schema.withDecodingDefault(Effect.succeed(6))),
  totp_period: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(86400),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  renewal_period: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(0),
    Schema.isLessThanOrEqualTo(36500),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Ordinary renewal is inactive for all LAPR-linked items while the LAPR module is enabled.',
    }),
}).annotate({ identifier: 'ItemCreateBody' })

export type ItemCreateBody = Schema.Schema.Type<typeof ItemCreateBodySchema>

export const ItemUpdateBodySchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Optional precondition, not an updatable field: the revision the edit was based on. The update is refused with 409 when the server has moved on since. Omitting it keeps the previous last-writer-wins behaviour.',
    }),
  ),
  label: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  login: Schema.optionalKey(Schema.String),
  email: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Schema.String),
  anyone_can_modify: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  icon: Schema.optionalKey(Schema.String),
  folder_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totp: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Base32 secret, otpauth://totp provisioning URI, or an empty string to remove TOTP',
    }),
  ),
  totp_algorithm: Schema.optionalKey(Schema.Literals(['sha1', 'sha256', 'sha512'])),
  totp_digits: Schema.optionalKey(Schema.Literals([6, 8])),
  totp_period: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(86400),
    ),
  ),
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        value: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  renewal_period: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(36500),
    ).annotate({
      description:
        'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Omission preserves the stored value. Changing the period does not reset password age. While LAPR is enabled, changing this value for a managed account or an endpoint connection credential returns HTTP 409; omitting it or resending the current value is allowed.',
    }),
  ),
}).annotate({ identifier: 'ItemUpdateBody' })

export type ItemUpdateBody = Schema.Schema.Type<typeof ItemUpdateBodySchema>

export const FolderCreateBodySchema = Schema.Unknown.annotate({ identifier: 'FolderCreateBody' })

export type FolderCreateBody = Schema.Schema.Type<typeof FolderCreateBodySchema>

export const FolderUpdateBodySchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Folder id to update (required).',
  }),
  title: Schema.optionalKey(Schema.String),
  parent_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'New parent id (move). Cross-domain personal ↔ shared moves are rejected (422).',
    }),
  ),
  complexity: Schema.optionalKey(
    Schema.Literals([0, 20, 38, 48, 60]).annotate({
      description:
        'Password complexity level. Must be one of the TeamPass levels; any other value is rejected with 422.',
    }),
  ),
  duration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  create_auth_without: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Allow item creation below the folder's minimum password strength (0/1). Omitted: preserve the current value, including when moving the folder.",
    }),
  ),
  edit_auth_without: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Allow item editing below the folder's minimum password strength (0/1). Omitted: preserve the current value, including when moving the folder.",
    }),
  ),
  deletion_protected: Schema.optionalKey(
    Schema.Literals([0, 1]).annotate({
      description:
        'Administrative protection against accidental deletion (0/1). Only an administrator may change it. A protected folder also prevents deletion of an ancestor subtree containing it.',
    }),
  ),
  icon: Schema.optionalKey(Schema.String),
  icon_selected: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FolderUpdateBody' })

export type FolderUpdateBody = Schema.Schema.Type<typeof FolderUpdateBodySchema>

export const CreatedResultSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.Boolean),
  message: Schema.optionalKey(Schema.String),
  newId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Revision allocated to the new item',
    }),
  ),
  revision_changed_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Unix UTC timestamp in seconds paired with the allocated revision; null when the date is unknown.',
    }),
  ),
}).annotate({ identifier: 'CreatedResult' })

export type CreatedResult = Schema.Schema.Type<typeof CreatedResultSchema>

export const FolderUpdateResultSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.Boolean),
  message: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'FolderUpdateResult' })

export type FolderUpdateResult = Schema.Schema.Type<typeof FolderUpdateResultSchema>

export const FolderDeleteResultSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.Boolean),
  message: Schema.optionalKey(Schema.String),
  deleted_folders: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Ids of the folder and every descendant that was soft-deleted.',
    }),
  ),
  deleted_items_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'FolderDeleteResult' })

export type FolderDeleteResult = Schema.Schema.Type<typeof FolderDeleteResultSchema>

type FolderNodeType = {
  id?: number
  title?: string
  isVisible?: boolean
  complexity?: 0 | 20 | 38 | 48 | 60
  childrens?: readonly FolderNodeType[]
}

export const FolderNodeSchema: Schema.Codec<FolderNodeType, unknown> = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  title: Schema.optionalKey(Schema.String),
  isVisible: Schema.optionalKey(Schema.Boolean),
  complexity: Schema.optionalKey(
    Schema.Literals([0, 20, 38, 48, 60]).annotate({
      description:
        'Minimum password strength required for items in this folder. 0 when no rule is set.',
    }),
  ),
  childrens: Schema.optionalKey(Schema.Array(Schema.suspend(() => FolderNodeSchema))),
}).annotate({ identifier: 'FolderNode' })

export type FolderNode = Schema.Schema.Type<typeof FolderNodeSchema>

export const WritableFolderSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  label: Schema.String,
  level: Schema.Number.check(Schema.isInt()),
  parent_id: Schema.Number.check(Schema.isInt()),
  first_position: Schema.Number.check(Schema.isInt()),
  position: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'MPTT left bound. The list is already sorted on it; use it to restore tree order after a client-side re-sort.',
  }),
  complexity: Schema.Literals([0, 20, 38, 48, 60]).annotate({
    description:
      'Minimum password strength required for items in this folder. 0 when no rule is set.',
  }),
  is_readonly: Schema.Literals([0, 1]).annotate({
    description:
      '1 when the resolved item access type is R. ND/NE/NDNE are NOT read-only — check can_edit and can_delete.',
  }),
  access_type: Schema.Literals(['R', 'W', 'NE', 'ND', 'NDNE']).annotate({
    description:
      "Effective access level for items contained in this folder, least-permissive-wins across all the user's roles (R > NDNE > NE = ND > W).",
  }),
  can_create: Schema.Literals([0, 1]).annotate({
    description:
      'Item right: 1 when the user may create an item in this folder (false only for R). This does not authorize creating a subfolder.',
  }),
  can_edit: Schema.Literals([0, 1]).annotate({
    description:
      'Item right: 1 when the user may edit existing items in this folder (false for NE, NDNE and R). This does not authorize renaming or moving the folder.',
  }),
  can_delete: Schema.Literals([0, 1]).annotate({
    description:
      'Item right: 1 when the user may delete items in this folder (false for ND, NDNE and R). This does not authorize deleting the folder.',
  }),
  is_personal: Schema.Literals([0, 1]).annotate({
    description:
      "1 when the folder is part of a personal folder tree; 0 for the shared domain. This endpoint only ever lists the caller's own personal folders, so in practice 1 means 'mine'.",
  }),
  is_personal_root: Schema.Literals([0, 1]).annotate({
    description:
      '1 for the protected root of the personal folder domain. A personal root cannot be renamed, moved or deleted.',
  }),
  deletion_protected: Schema.Literals([0, 1]).annotate({
    description: '1 when this folder itself is protected against accidental deletion.',
  }),
  contains_deletion_protected: Schema.Literals([0, 1]).annotate({
    description:
      '1 when this folder or any descendant is protected, so deleting this subtree is blocked.',
  }),
  can_create_subfolder: Schema.Literals([0, 1]).annotate({
    description:
      'Folder-management hint: 1 when POST /folder/create may use this folder as its parent according to the current access, read-only state, API create permission and global folder-management rules. The create route performs the final validation.',
  }),
  can_rename_folder: Schema.Literals([0, 1]).annotate({
    description:
      'Folder-management hint: 1 when the source folder is eligible for rename according to the current access, read-only state, API update permission, global folder-management rules and personal-root protection. PUT /folder/update performs the final validation.',
  }),
  can_move_folder: Schema.Literals([0, 1]).annotate({
    description:
      'Folder-management hint for the source only: 1 when the source folder is eligible to move. PUT /folder/update separately validates the chosen destination, including access, read-only state, cycles, personal/shared domain boundaries and root permission.',
  }),
  can_delete_folder: Schema.Literals([0, 1]).annotate({
    description:
      'Folder-management hint: 1 when the source folder is eligible for deletion according to the current access, read-only state, API delete permission, global folder-management rules, personal-root protection and administrative deletion protection in its subtree. DELETE /folder/delete performs the final validation, including LAPR relationships at mutation time.',
  }),
}).annotate({ identifier: 'WritableFolder' })

export type WritableFolder = Schema.Schema.Type<typeof WritableFolderSchema>

export const UserSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  login: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lastname: Schema.optionalKey(Schema.NullOr(Schema.String)),
  email: Schema.optionalKey(Schema.NullOr(Schema.String)),
  admin: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  gestionnaire: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  disabled: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_connection_time: Schema.optionalKey(
    Schema.NullOr(Schema.Union([Schema.Number.check(Schema.isInt()), Schema.String])),
  ),
  is_ready_for_usage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  personal_folder: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  auth_type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const WebauthnCreateBodySchema = Schema.Struct({
  item_id: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description:
      "Existing item the passkey is attached to. It inherits the item's folder rights, restriction and recycle bin.",
  }),
  rp_id: Schema.String.annotate({
    description:
      'Relying party id requested by the site (a domain, e.g. github.com). Must be the host of the client data origin or one of its parent domains.',
  }),
  rp_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  user_handle: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description: 'Relying party user id (1 to 64 bytes), base64url.',
  }),
  user_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  user_display_name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 255, {
        expected: 'a string of at most 255 characters',
      }),
    ),
  ),
  pub_key_cred_params: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.Number.check(Schema.isInt()),
        Schema.Struct({
          type: Schema.optionalKey(Schema.String),
          alg: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ]),
    ).annotate({
      description:
        'Algorithms accepted by the relying party, as COSE identifiers or PublicKeyCredentialParameters objects. ES256 (-7) must be among them; an empty list means the WebAuthn default.',
    }),
  ),
  client_data_json: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description:
      "Client data JSON built by the extension (type webauthn.create), base64url. Its origin must be the tab's real origin, taken from the browser, never from the page.",
  }),
  user_verified: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether the extension verified the user (sets the UV flag).',
  }),
  excluded_credential_ids: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
        description: 'Credential id, base64url.',
      }),
    )
      .check(Schema.isMaxLength(100))
      .annotate({ description: 'excludeCredentials of the relying party. A match answers 409.' }),
  ),
}).annotate({ identifier: 'WebauthnCreateBody' })

export type WebauthnCreateBody = Schema.Schema.Type<typeof WebauthnCreateBodySchema>

export const WebauthnCreatedCredentialSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'TeamPass identifier of the passkey',
  }),
  item_id: Schema.Number.check(Schema.isInt()),
  rp_id: Schema.String,
  credential_id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description: 'Server-generated credential id, also the rawId of the PublicKeyCredential.',
  }),
  user_handle: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description: 'Relying party user id',
  }),
  attestation_object: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description: 'CBOR attestation object, format none.',
  }),
  authenticator_data: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description: 'Authenticator data, for AuthenticatorAttestationResponse.getAuthenticatorData().',
  }),
  public_key: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description: 'DER SubjectPublicKeyInfo, for AuthenticatorAttestationResponse.getPublicKey().',
  }),
  public_key_algorithm: Schema.Literal(-7),
  transports: Schema.Array(Schema.String),
}).annotate({ identifier: 'WebauthnCreatedCredential' })

export type WebauthnCreatedCredential = Schema.Schema.Type<typeof WebauthnCreatedCredentialSchema>

export const WebauthnCredentialSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  credential_id: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
      description: 'Credential id',
    }),
  ),
  rp_id: Schema.optionalKey(Schema.String),
  rp_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  user_handle: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
      description: 'Relying party user id',
    }),
  ),
  user_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  user_display_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
  item_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  item_label: Schema.optionalKey(Schema.String),
  folder_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Unix UTC timestamp' }),
  ),
  last_used_at: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Unix UTC timestamp',
    }),
  ),
})
  .annotate({ description: 'Passkey metadata. Key material is never returned.' })
  .annotate({ identifier: 'WebauthnCredential' })

export type WebauthnCredential = Schema.Schema.Type<typeof WebauthnCredentialSchema>

export const WebauthnAssertBodySchema = Schema.Struct({
  credential_id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description: 'Credential id',
  }),
  rp_id: Schema.String.annotate({
    description: "Relying party id requested by the site. Must equal the passkey's.",
  }),
  client_data_json: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description:
      'Client data JSON built by the extension (type webauthn.get), base64url. Signed as is.',
  }),
  user_verified: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
}).annotate({ identifier: 'WebauthnAssertBody' })

export type WebauthnAssertBody = Schema.Schema.Type<typeof WebauthnAssertBodySchema>

export const WebauthnAssertionSchema = Schema.Struct({
  credential_id: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description: 'Credential id',
  }),
  authenticator_data: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description: 'Authenticator data',
  }),
  signature: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description: 'DER ECDSA signature of authenticatorData ‖ SHA-256(clientDataJSON)',
  }),
  user_handle: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]+$/)).annotate({
    description: 'Relying party user id',
  }),
}).annotate({ identifier: 'WebauthnAssertion' })

export type WebauthnAssertion = Schema.Schema.Type<typeof WebauthnAssertionSchema>

export const DevicePairingClaimSchema = Schema.Struct({
  pairing_id: Schema.String.check(Schema.isPattern(/^[a-f0-9]{32}$/)),
  pairing_secret: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{43}$/)),
  challenge: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{43}$/)),
  public_key: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 2048, {
      expected: 'a string of at most 2048 characters',
    }),
  ).annotate({
    description: 'Ephemeral RSA-3072 public PEM, exponent 65537; private keys are refused.',
  }),
  device_label: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 128, {
      expected: 'a string of at most 128 characters',
    }),
  ),
}).annotate({ identifier: 'DevicePairingClaim' })

export type DevicePairingClaim = Schema.Schema.Type<typeof DevicePairingClaimSchema>

export const DevicePairingProofSchema = Schema.Struct({
  pairing_id: Schema.String.check(Schema.isPattern(/^[a-f0-9]{32}$/)),
  claim_id: Schema.String.check(Schema.isPattern(/^[a-f0-9]{32}$/)),
  verifier: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9_-]{43}$/)),
}).annotate({ identifier: 'DevicePairingProof' })

export type DevicePairingProof = Schema.Schema.Type<typeof DevicePairingProofSchema>

export const DevicePairingStateSchema = Schema.Struct({
  pairing_id: Schema.String.check(Schema.isPattern(/^[a-f0-9]{32}$/)),
  state: Schema.Literals([
    'awaiting_scan',
    'awaiting_approval',
    'approved',
    'delivered',
    'completed',
    'rejected',
    'cancelled',
    'expired',
  ]),
  expires_at: Schema.Number.check(Schema.isInt()),
  server_time: Schema.Number.check(Schema.isInt()),
  poll_interval: Schema.Literal(2),
  claim_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-f0-9]{32}$/))),
  comparison_code: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]{6}$/))),
  key_fingerprint: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[a-f0-9]{64}$/))),
  handoff: Schema.optionalKey(
    Schema.Struct({
      version: Schema.Literal(1),
      algorithm: Schema.Literal('RSA-OAEP-256'),
      key_fingerprint: Schema.String,
      ciphertext: Schema.String.annotate({
        description:
          'Base64url OAEP ciphertext of the 64 ASCII PAT characters. SHA-256, MGF1-SHA256, empty label.',
      }),
      server_url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      username: Schema.String,
      delivery_until: Schema.Number.check(Schema.isInt()),
      credential_id: Schema.Number.check(Schema.isInt()),
      credential_expires_at: Schema.Number.check(Schema.isInt()),
    }),
  ),
}).annotate({ identifier: 'DevicePairingState' })

export type DevicePairingState = Schema.Schema.Type<typeof DevicePairingStateSchema>

export const DevicePairingCapabilitiesSchema = Schema.Struct({
  type: Schema.Literal('teampass.device-pairing'),
  version: Schema.Literal(1),
  experimental: Schema.Literal(true),
  algorithm: Schema.Literal('RSA-OAEP-256'),
  key_bits: Schema.Literal(3072),
  credential_status: Schema.optionalKey(Schema.Literal(true)),
  credential_lifetime_days: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(3650),
    ),
  ),
  ttl: Schema.Literal(180),
  poll_interval: Schema.Literal(2),
}).annotate({ identifier: 'DevicePairingCapabilities' })

export type DevicePairingCapabilities = Schema.Schema.Type<typeof DevicePairingCapabilitiesSchema>

export const OfflineVaultPolicySchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description: 'The administrator allows offline vaults on this instance',
  }),
  allowed: Schema.Boolean.annotate({
    description:
      'enabled, the caller is not an administrator, and holds an allowed role. false: the client erases its copy',
  }),
  reason: Schema.NullOr(Schema.Literals(['disabled', 'admin', 'role_not_allowed'])).annotate({
    description: 'Why allowed is false; null when allowed',
  }),
  retention_days: Schema.Struct({
    max: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(365),
    ).annotate({ description: 'Longest time a copy may live without a successful contact' }),
    default: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  }),
  totp_allowed: Schema.Boolean.annotate({
    description:
      'TOTP secrets may be kept in the copy. false: the client drops them before storing',
  }),
  personal_folders_allowed: Schema.Boolean.annotate({
    description: 'Items of personal folders may be kept in the copy',
  }),
  min_sync_interval_minutes: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(15),
    Schema.isLessThanOrEqualTo(1440),
  ).annotate({ description: 'Shortest interval between two automatic synchronizations' }),
}).annotate({ identifier: 'OfflineVaultPolicy' })

export type OfflineVaultPolicy = Schema.Schema.Type<typeof OfflineVaultPolicySchema>

export const SecureSendPolicySchema = Schema.Struct({
  enabled: Schema.Boolean.annotate({
    description: 'One-time view links and secure_send_api_enabled are both on',
  }),
  item_send_allowed: Schema.Boolean.annotate({
    description:
      'enabled, and the caller is not an administrator (administrators have no item access)',
  }),
  note_send_allowed: Schema.Boolean.annotate({
    description:
      'enabled, and note sends are allowed by the administrator (every account, administrators included)',
  }),
  require_passphrase: Schema.Boolean,
  passphrase_max_bytes: Schema.Literal(1024),
  note_max_bytes: Schema.Literal(16000).annotate({
    description: 'Maximum size of a note, in UTF-8 bytes of its five members together',
  }),
  days: Schema.Struct({
    max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    default: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  }),
  views: Schema.Struct({
    max: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
    default: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  }),
  public_address_available: Schema.Boolean.annotate({
    description:
      'A valid public Secure Send address is configured (public_address can be requested)',
  }),
  totp_allowed: Schema.Boolean.annotate({
    description: 'false for read-only accounts: include_totp is then ignored',
  }),
  email: Schema.Struct({ allowed: Schema.Boolean, configured: Schema.Boolean }),
  sender_name_shown: Schema.Boolean.annotate({
    description: "The recipient sees the sender's display name",
  }),
}).annotate({ identifier: 'SecureSendPolicy' })

export type SecureSendPolicy = Schema.Schema.Type<typeof SecureSendPolicySchema>

export const SecureSendNoteSchema = Schema.StructWithRest(
  Schema.Struct({
    title: Schema.optionalKey(Schema.String.annotate({ description: 'Shown as the label' })),
    secret: Schema.optionalKey(Schema.String.annotate({ description: 'Shown as the password' })),
    note: Schema.optionalKey(
      Schema.String.annotate({ description: 'Shown as the description, line breaks kept' }),
    ),
    login: Schema.optionalKey(Schema.String),
    url: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['title', 'secret', 'note', 'login', 'url'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Content of a note send. Every member is an optional string (null = omitted); secret or note must be non-blank (else 400 empty_note). Together at most note_max_bytes UTF-8 bytes. title, login and url are trimmed.',
  })
  .annotate({ identifier: 'SecureSendNote' })

export type SecureSendNote = Schema.Schema.Type<typeof SecureSendNoteSchema>

export const SecureSendCreateBodySchema = Schema.Unknown.annotate({
  description:
    'Unknown members are refused (400). A null optional member counts as omitted. An item send needs item_id and refuses note; a note send needs note and refuses item_id and include_totp.',
}).annotate({ identifier: 'SecureSendCreateBody' })

export type SecureSendCreateBody = Schema.Schema.Type<typeof SecureSendCreateBodySchema>

export const SecureSendCreatedSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Link identifier, the id of DELETE /secureSend/revoke',
  }),
  type: Schema.Literals(['item', 'note']),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'Bearer secret: anyone holding it (and the passphrase, if any) can open the link',
  }),
  item_id: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'null for a note',
  }),
  expires_at: Schema.Number.check(Schema.isInt()).annotate({ description: 'Unix timestamp' }),
  max_views: Schema.Number.check(Schema.isInt()),
  has_passphrase: Schema.Boolean,
  public_address: Schema.Boolean,
  totp_included: Schema.Boolean.annotate({ description: 'Always false for a note' }),
  description_truncated: Schema.Boolean.annotate({
    description:
      'The item description was shortened to fit the link storage (always false for a note)',
  }),
  email_queued: Schema.Boolean,
}).annotate({ identifier: 'SecureSendCreated' })

export type SecureSendCreated = Schema.Schema.Type<typeof SecureSendCreatedSchema>

export const SecureSendLinkSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Link identifier, the id of DELETE /secureSend/revoke',
  }),
  type: Schema.Literals(['item', 'note']),
  item_id: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'null for a note',
  }),
  folder_id: Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
    description: 'Current folder of the item; null for a note',
  }),
  label: Schema.NullOr(Schema.String).annotate({
    description:
      'Current item label (HTML entities decoded: escape it when rendering); null for a note, whose title only exists inside the encrypted link',
  }),
  has_passphrase: Schema.Boolean,
  expires_at: Schema.Number.check(Schema.isInt()).annotate({ description: 'Unix timestamp' }),
  max_views: Schema.Number.check(Schema.isInt()),
  remaining_views: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  suspended: Schema.Boolean.annotate({
    description:
      'The link cannot be opened while a policy forbids it (note sends disabled, or a passphrase now required); it still counts and can be revoked',
  }),
  email_status: Schema.NullOr(
    Schema.Literals(['queued', 'accepted', 'failed', 'not_sent', 'unknown']),
  ).annotate({
    description:
      'Email invitation outcome; null when the link was not emailed. accepted means accepted by the mail server, not delivered',
  }),
}).annotate({ identifier: 'SecureSendLink' })

export type SecureSendLink = Schema.Schema.Type<typeof SecureSendLinkSchema>

export const SecureSendRevokedSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Identifier of the revoked link',
  }),
}).annotate({ identifier: 'SecureSendRevoked' })

export type SecureSendRevoked = Schema.Schema.Type<typeof SecureSendRevokedSchema>

export const SecureSendProblemSchema = (() => {
  const M0 = ProblemSchema
  const M1 = Schema.Struct({
    reason: Schema.optionalKey(
      Schema.Literals([
        'secure_send_disabled',
        'invalid_payload',
        'invalid_email',
        'empty_note',
        'not_found',
        'not_allowed',
        'email_not_allowed',
        'notes_not_allowed',
        'passphrase_required',
        'cannot_decrypt',
        'totp_unusable',
        'email_requires_https',
        'email_rate_limited',
        'email_not_configured',
        'invalid_public_url',
        'server_error',
      ]).annotate({ description: 'Stable machine-readable cause; map it, not the detail text' }),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})().annotate({ identifier: 'SecureSendProblem' })

export type SecureSendProblem = Schema.Schema.Type<typeof SecureSendProblemSchema>

export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(500)),
  ),
)
export const OffsetParamsSchema = resolver(
  Schema.toStandardSchemaV1(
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
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
)
export const IdempotencyKeyParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^[!-~]+$/),
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ),
  ),
)

export const XTotalCountHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt())),
)
export const IdempotencyReplayedHeaderSchema = resolver(
  Schema.toStandardSchemaV1(Schema.Literal('true')),
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const JwtTokenResponse = {
  description: 'Authentication succeeded',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            token: Schema.String,
            teampass_version: Schema.String.check(
              Schema.isPattern(/^\d+\.\d+\.\d+\.\d+$/),
            ).annotate({
              description:
                'Complete TeamPass server release version returned in the response body, outside the JWT.',
              jsonSchemaExamples: ['3.2.1.2'],
            }),
            teampass_version_major: Schema.String.check(
              Schema.isPattern(/^\d+\.\d+\.\d+$/),
            ).annotate({
              description:
                'Base TeamPass server version (major.minor.patch) returned in the response body.',
              jsonSchemaExamples: ['3.2.1'],
            }),
            teampass_version_minor: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
              description:
                'Final TeamPass release revision component returned in the response body.',
              jsonSchemaExamples: ['2'],
            }),
          }),
        ),
      ),
    },
  },
}
export const ExtensionSettingsResponse = {
  description: 'Browser extension connection settings',
  content: {
    'application/json': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.Struct({
            extension_fqdn: Schema.String,
            extension_key: Schema.String,
            extension_url: Schema.String,
            teampass_version: Schema.String.check(
              Schema.isPattern(/^\d+\.\d+\.\d+\.\d+$/),
            ).annotate({
              description:
                'Complete TeamPass server release version, refreshed independently of authentication.',
              jsonSchemaExamples: ['3.2.1.2'],
            }),
            teampass_version_major: Schema.String.check(
              Schema.isPattern(/^\d+\.\d+\.\d+$/),
            ).annotate({
              description: 'Base TeamPass server version (major.minor.patch).',
              jsonSchemaExamples: ['3.2.1'],
            }),
            teampass_version_minor: Schema.String.check(Schema.isPattern(/^\d+$/)).annotate({
              description: 'Final TeamPass release revision component.',
              jsonSchemaExamples: ['2'],
            }),
          }),
        ),
      ),
    },
  },
}
export const BadRequestResponse = {
  description: 'Missing or invalid parameters',
  content: {
    'application/problem+json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
  },
}
export const UnauthorizedResponse = {
  description: 'Missing, invalid or expired credentials/token',
  content: {
    'application/problem+json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
  },
}
export const ForbiddenResponse = {
  description: 'Permission denied',
  content: {
    'application/problem+json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
  },
}
export const NotFoundResponse = {
  description: 'Resource not found',
  content: {
    'application/problem+json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
  },
}
export const MethodNotAllowedResponse = {
  description: 'HTTP method not supported for this endpoint (Allow header lists supported methods)',
  headers: { Allow: { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
  content: {
    'application/problem+json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
  },
}
export const ConflictResponse = {
  description: 'The resource changed while the request was being processed',
  content: {
    'application/problem+json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
  },
}
export const UnprocessableEntityResponse = {
  description: 'Validation failed',
  content: {
    'application/problem+json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
  },
}
export const InternalErrorResponse = {
  description: 'Internal server error',
  content: {
    'application/problem+json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
  },
}
export const ApiDisabledResponse = {
  description: 'API disabled in TeamPass settings',
  content: {
    'application/problem+json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
  },
}
export const RateLimitedResponse = {
  description: 'Rate limit exceeded (api_rate_limit_per_minute, per user and per IP)',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying',
      schema: resolver(Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt()))),
    },
  },
  content: {
    'application/problem+json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
  },
}
export const HttpsRequiredResponse = {
  description:
    'Request rejected because api_require_https is enabled and the request was sent over plain HTTP',
  content: {
    'application/problem+json': { schema: resolver(Schema.toStandardSchemaV1(ProblemSchema)) },
  },
}
