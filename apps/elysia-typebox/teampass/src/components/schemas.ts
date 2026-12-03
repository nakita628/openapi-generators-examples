import { t } from 'elysia'

export const ProblemSchema = t.Object(
  {
    type: t.Optional(t.String({ default: 'about:blank' })),
    title: t.Optional(t.String()),
    status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    detail: t.Optional(t.String()),
    error: t.Optional(t.String()),
  },
  {
    description:
      "RFC 9457 problem details; the legacy 'error' member duplicates 'detail' for backward compatibility.",
  },
)

export const CustomFieldSchema = t.Object(
  {
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    type: t.Optional(t.String()),
    masked: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    value: t.Optional(t.String()),
  },
  {
    description:
      "A custom field value attached to an item. Fields restricted via 'Restrict Visibility to' (categories.role_visibility) are omitted entirely for users holding none of the required roles; their value is never decrypted nor returned. No admin bypass.",
  },
)

export const ItemSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  revision: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Monotonic revision of the item, bumped on every content change. Compare it against a cached copy to detect staleness; the larger value is the newer one.',
    }),
  ),
  revision_changed_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Unix UTC timestamp in seconds paired with revision. It changes on functional content revisions, never on reads or ciphertext-only rewrites; null means the date is unknown.',
      }),
      t.Null(),
    ]),
  ),
  label: t.Optional(t.String()),
  description: t.Optional(t.String()),
  pwd: t.Optional(t.String({ description: 'Decrypted password' })),
  url: t.Optional(t.String()),
  login: t.Optional(t.String()),
  email: t.Optional(t.String()),
  viewed_no: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  fa_icon: t.Optional(t.Union([t.String(), t.Null()])),
  inactif: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  perso: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  id_tree: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  folder_label: t.Optional(t.Union([t.String(), t.Null()])),
  path: t.Optional(t.String()),
  totp: t.Optional(t.Union([t.String(), t.Null()])),
  totp_algorithm: t.Optional(t.UnionEnum(['sha1', 'sha256', 'sha512'], { default: undefined })),
  totp_digits: t.Optional(t.UnionEnum([6, 8], { default: undefined })),
  totp_period: t.Optional(t.Integer({ minimum: 1, maximum: 86400 })),
  favicon_url: t.Optional(t.Union([t.String(), t.Null()])),
  tags: t.Optional(t.Union([t.String(), t.Null()])),
  anyone_can_modify: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()])),
  fields: t.Optional(t.Array(CustomFieldSchema)),
  renewal_period: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 36500,
      description:
        'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Ordinary renewal is inactive for all LAPR-linked items while the LAPR module is enabled.',
    }),
  ),
})

export const ItemSummarySchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  revision: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Monotonic revision of the item, bumped on every content change. Compare it against a cached copy to detect staleness; the larger value is the newer one.',
    }),
  ),
  revision_changed_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Unix UTC timestamp in seconds paired with revision; null when the date is unknown.',
      }),
      t.Null(),
    ]),
  ),
  label: t.Optional(t.String()),
  login: t.Optional(t.String()),
  url: t.Optional(t.String()),
  folder_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  has_otp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  favicon_url: t.Optional(t.String()),
})

export const ItemCreateBodySchema = t.Object({
  label: t.String(),
  folder_id: t.Integer({ maximum: 9007199254740991 }),
  password: t.String(),
  description: t.Optional(t.String()),
  login: t.String(),
  email: t.String(),
  url: t.String(),
  tags: t.String(),
  anyone_can_modify: t.Integer({ maximum: 9007199254740991 }),
  icon: t.Optional(t.String()),
  totp: t.Optional(t.String({ description: 'Base32 secret or otpauth://totp provisioning URI' })),
  totp_algorithm: t.Optional(t.UnionEnum(['sha1', 'sha256', 'sha512'], { default: 'sha1' })),
  totp_digits: t.Optional(t.UnionEnum([6, 8], { default: 6 })),
  totp_period: t.Optional(t.Integer({ minimum: 1, maximum: 86400, default: 30 })),
  fields: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        value: t.Optional(t.String()),
      }),
    ),
  ),
  renewal_period: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 36500,
      description:
        'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Ordinary renewal is inactive for all LAPR-linked items while the LAPR module is enabled.',
      default: 0,
    }),
  ),
})

export const ItemUpdateBodySchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  revision: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Optional precondition, not an updatable field: the revision the edit was based on. The update is refused with 409 when the server has moved on since. Omitting it keeps the previous last-writer-wins behaviour.',
    }),
  ),
  label: t.Optional(t.String()),
  password: t.Optional(t.String()),
  description: t.Optional(t.String()),
  login: t.Optional(t.String()),
  email: t.Optional(t.String()),
  url: t.Optional(t.String()),
  tags: t.Optional(t.String()),
  anyone_can_modify: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  icon: t.Optional(t.String()),
  folder_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  totp: t.Optional(
    t.String({
      description:
        'Base32 secret, otpauth://totp provisioning URI, or an empty string to remove TOTP',
    }),
  ),
  totp_algorithm: t.Optional(t.UnionEnum(['sha1', 'sha256', 'sha512'], { default: undefined })),
  totp_digits: t.Optional(t.UnionEnum([6, 8], { default: undefined })),
  totp_period: t.Optional(t.Integer({ minimum: 1, maximum: 86400 })),
  fields: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        value: t.Optional(t.String()),
      }),
    ),
  ),
  renewal_period: t.Optional(
    t.Integer({
      minimum: 0,
      maximum: 36500,
      description:
        'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Omission preserves the stored value. Changing the period does not reset password age. While LAPR is enabled, changing this value for a managed account or an endpoint connection credential returns HTTP 409; omitting it or resending the current value is allowed.',
    }),
  ),
})

export const FolderCreateBodySchema = t.Unknown()

export const FolderUpdateBodySchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991, description: 'Folder id to update (required).' }),
  title: t.Optional(t.String()),
  parent_id: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'New parent id (move). Cross-domain personal ↔ shared moves are rejected (422).',
    }),
  ),
  complexity: t.Optional(
    t.UnionEnum([0, 20, 38, 48, 60], {
      description:
        'Password complexity level. Must be one of the TeamPass levels; any other value is rejected with 422.',
      default: undefined,
    }),
  ),
  duration: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  create_auth_without: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Allow item creation below the folder's minimum password strength (0/1). Omitted: preserve the current value, including when moving the folder.",
    }),
  ),
  edit_auth_without: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Allow item editing below the folder's minimum password strength (0/1). Omitted: preserve the current value, including when moving the folder.",
    }),
  ),
  deletion_protected: t.Optional(
    t.UnionEnum([0, 1], {
      description:
        'Administrative protection against accidental deletion (0/1). Only an administrator may change it. A protected folder also prevents deletion of an ancestor subtree containing it.',
      default: undefined,
    }),
  ),
  icon: t.Optional(t.String()),
  icon_selected: t.Optional(t.String()),
})

export const CreatedResultSchema = t.Object({
  error: t.Optional(t.Boolean()),
  message: t.Optional(t.String()),
  newId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  revision: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Revision allocated to the new item' }),
  ),
  revision_changed_at: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Unix UTC timestamp in seconds paired with the allocated revision; null when the date is unknown.',
      }),
      t.Null(),
    ]),
  ),
})

export const FolderUpdateResultSchema = t.Object({
  error: t.Optional(t.Boolean()),
  message: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const FolderDeleteResultSchema = t.Object({
  error: t.Optional(t.Boolean()),
  message: t.Optional(t.String()),
  deleted_folders: t.Optional(
    t.Array(t.Integer({ maximum: 9007199254740991 }), {
      description: 'Ids of the folder and every descendant that was soft-deleted.',
    }),
  ),
  deleted_items_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const FolderNodeSchema = t.Recursive((Self) =>
  t.Object({
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.Optional(t.String()),
    isVisible: t.Optional(t.Boolean()),
    complexity: t.Optional(
      t.UnionEnum([0, 20, 38, 48, 60], {
        description:
          'Minimum password strength required for items in this folder. 0 when no rule is set.',
        default: undefined,
      }),
    ),
    childrens: t.Optional(t.Array(Self)),
  }),
)

export const WritableFolderSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991 }),
  label: t.String(),
  level: t.Integer({ maximum: 9007199254740991 }),
  parent_id: t.Integer({ maximum: 9007199254740991 }),
  first_position: t.Integer({ maximum: 9007199254740991 }),
  position: t.Integer({
    maximum: 9007199254740991,
    description:
      'MPTT left bound. The list is already sorted on it; use it to restore tree order after a client-side re-sort.',
  }),
  complexity: t.UnionEnum([0, 20, 38, 48, 60], {
    description:
      'Minimum password strength required for items in this folder. 0 when no rule is set.',
    default: undefined,
  }),
  is_readonly: t.UnionEnum([0, 1], {
    description:
      '1 when the resolved item access type is R. ND/NE/NDNE are NOT read-only — check can_edit and can_delete.',
    default: undefined,
  }),
  access_type: t.UnionEnum(['R', 'W', 'NE', 'ND', 'NDNE'], {
    description:
      "Effective access level for items contained in this folder, least-permissive-wins across all the user's roles (R > NDNE > NE = ND > W).",
    default: undefined,
  }),
  can_create: t.UnionEnum([0, 1], {
    description:
      'Item right: 1 when the user may create an item in this folder (false only for R). This does not authorize creating a subfolder.',
    default: undefined,
  }),
  can_edit: t.UnionEnum([0, 1], {
    description:
      'Item right: 1 when the user may edit existing items in this folder (false for NE, NDNE and R). This does not authorize renaming or moving the folder.',
    default: undefined,
  }),
  can_delete: t.UnionEnum([0, 1], {
    description:
      'Item right: 1 when the user may delete items in this folder (false for ND, NDNE and R). This does not authorize deleting the folder.',
    default: undefined,
  }),
  is_personal: t.UnionEnum([0, 1], {
    description:
      "1 when the folder is part of a personal folder tree; 0 for the shared domain. This endpoint only ever lists the caller's own personal folders, so in practice 1 means 'mine'.",
    default: undefined,
  }),
  is_personal_root: t.UnionEnum([0, 1], {
    description:
      '1 for the protected root of the personal folder domain. A personal root cannot be renamed, moved or deleted.',
    default: undefined,
  }),
  deletion_protected: t.UnionEnum([0, 1], {
    description: '1 when this folder itself is protected against accidental deletion.',
    default: undefined,
  }),
  contains_deletion_protected: t.UnionEnum([0, 1], {
    description:
      '1 when this folder or any descendant is protected, so deleting this subtree is blocked.',
    default: undefined,
  }),
  can_create_subfolder: t.UnionEnum([0, 1], {
    description:
      'Folder-management hint: 1 when POST /folder/create may use this folder as its parent according to the current access, read-only state, API create permission and global folder-management rules. The create route performs the final validation.',
    default: undefined,
  }),
  can_rename_folder: t.UnionEnum([0, 1], {
    description:
      'Folder-management hint: 1 when the source folder is eligible for rename according to the current access, read-only state, API update permission, global folder-management rules and personal-root protection. PUT /folder/update performs the final validation.',
    default: undefined,
  }),
  can_move_folder: t.UnionEnum([0, 1], {
    description:
      'Folder-management hint for the source only: 1 when the source folder is eligible to move. PUT /folder/update separately validates the chosen destination, including access, read-only state, cycles, personal/shared domain boundaries and root permission.',
    default: undefined,
  }),
  can_delete_folder: t.UnionEnum([0, 1], {
    description:
      'Folder-management hint: 1 when the source folder is eligible for deletion according to the current access, read-only state, API delete permission, global folder-management rules, personal-root protection and administrative deletion protection in its subtree. DELETE /folder/delete performs the final validation, including LAPR relationships at mutation time.',
    default: undefined,
  }),
})

export const UserSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  login: t.Optional(t.String()),
  name: t.Optional(t.Union([t.String(), t.Null()])),
  lastname: t.Optional(t.Union([t.String(), t.Null()])),
  email: t.Optional(t.Union([t.String(), t.Null()])),
  admin: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  gestionnaire: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  disabled: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  last_connection_time: t.Optional(
    t.Union([t.Union([t.Integer({ maximum: 9007199254740991 }), t.String()]), t.Null()]),
  ),
  is_ready_for_usage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  personal_folder: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  auth_type: t.Optional(t.String()),
})

export const WebauthnCreateBodySchema = t.Object({
  item_id: t.Integer({
    minimum: 1,
    maximum: 9007199254740991,
    description:
      "Existing item the passkey is attached to. It inherits the item's folder rights, restriction and recycle bin.",
  }),
  rp_id: t.String({
    description:
      'Relying party id requested by the site (a domain, e.g. github.com). Must be the host of the client data origin or one of its parent domains.',
  }),
  rp_name: t.Optional(t.String({ maxLength: 255 })),
  user_handle: t.String({
    pattern: '^[A-Za-z0-9_-]+$',
    description: 'Relying party user id (1 to 64 bytes), base64url.',
  }),
  user_name: t.Optional(t.String({ maxLength: 255 })),
  user_display_name: t.Optional(t.String({ maxLength: 255 })),
  pub_key_cred_params: t.Optional(
    t.Array(
      t.Union([
        t.Integer({ maximum: 9007199254740991 }),
        t.Object({
          type: t.Optional(t.String()),
          alg: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        }),
      ]),
      {
        description:
          'Algorithms accepted by the relying party, as COSE identifiers or PublicKeyCredentialParameters objects. ES256 (-7) must be among them; an empty list means the WebAuthn default.',
      },
    ),
  ),
  client_data_json: t.String({
    pattern: '^[A-Za-z0-9_-]+$',
    description:
      "Client data JSON built by the extension (type webauthn.create), base64url. Its origin must be the tab's real origin, taken from the browser, never from the page.",
  }),
  user_verified: t.Optional(
    t.Boolean({
      description: 'Whether the extension verified the user (sets the UV flag).',
      default: false,
    }),
  ),
  excluded_credential_ids: t.Optional(
    t.Array(t.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Credential id, base64url.' }), {
      maxItems: 100,
      description: 'excludeCredentials of the relying party. A match answers 409.',
    }),
  ),
})

export const WebauthnCreatedCredentialSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991, description: 'TeamPass identifier of the passkey' }),
  item_id: t.Integer({ maximum: 9007199254740991 }),
  rp_id: t.String(),
  credential_id: t.String({
    pattern: '^[A-Za-z0-9_-]+$',
    description: 'Server-generated credential id, also the rawId of the PublicKeyCredential.',
  }),
  user_handle: t.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Relying party user id' }),
  attestation_object: t.String({
    pattern: '^[A-Za-z0-9_-]+$',
    description: 'CBOR attestation object, format none.',
  }),
  authenticator_data: t.String({
    pattern: '^[A-Za-z0-9_-]+$',
    description: 'Authenticator data, for AuthenticatorAttestationResponse.getAuthenticatorData().',
  }),
  public_key: t.String({
    pattern: '^[A-Za-z0-9_-]+$',
    description: 'DER SubjectPublicKeyInfo, for AuthenticatorAttestationResponse.getPublicKey().',
  }),
  public_key_algorithm: t.Literal(-7),
  transports: t.Array(t.String()),
})

export const WebauthnCredentialSchema = t.Object(
  {
    id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    credential_id: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Credential id' }),
    ),
    rp_id: t.Optional(t.String()),
    rp_name: t.Optional(t.Union([t.String(), t.Null()])),
    user_handle: t.Optional(
      t.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Relying party user id' }),
    ),
    user_name: t.Optional(t.Union([t.String(), t.Null()])),
    user_display_name: t.Optional(t.Union([t.String(), t.Null()])),
    item_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    item_label: t.Optional(t.String()),
    folder_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    created_at: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Unix UTC timestamp' }),
    ),
    last_used_at: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'Unix UTC timestamp' }),
        t.Null(),
      ]),
    ),
  },
  { description: 'Passkey metadata. Key material is never returned.' },
)

export const WebauthnAssertBodySchema = t.Object({
  credential_id: t.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Credential id' }),
  rp_id: t.String({
    description: "Relying party id requested by the site. Must equal the passkey's.",
  }),
  client_data_json: t.String({
    pattern: '^[A-Za-z0-9_-]+$',
    description:
      'Client data JSON built by the extension (type webauthn.get), base64url. Signed as is.',
  }),
  user_verified: t.Optional(t.Boolean({ default: false })),
})

export const WebauthnAssertionSchema = t.Object({
  credential_id: t.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Credential id' }),
  authenticator_data: t.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Authenticator data' }),
  signature: t.String({
    pattern: '^[A-Za-z0-9_-]+$',
    description: 'DER ECDSA signature of authenticatorData ‖ SHA-256(clientDataJSON)',
  }),
  user_handle: t.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Relying party user id' }),
})

export const DevicePairingClaimSchema = t.Object({
  pairing_id: t.String({ pattern: '^[a-f0-9]{32}$' }),
  pairing_secret: t.String({ pattern: '^[A-Za-z0-9_-]{43}$' }),
  challenge: t.String({ pattern: '^[A-Za-z0-9_-]{43}$' }),
  public_key: t.String({
    maxLength: 2048,
    description: 'Ephemeral RSA-3072 public PEM, exponent 65537; private keys are refused.',
  }),
  device_label: t.String({ minLength: 1, maxLength: 128 }),
})

export const DevicePairingProofSchema = t.Object({
  pairing_id: t.String({ pattern: '^[a-f0-9]{32}$' }),
  claim_id: t.String({ pattern: '^[a-f0-9]{32}$' }),
  verifier: t.String({ pattern: '^[A-Za-z0-9_-]{43}$' }),
})

export const DevicePairingStateSchema = t.Object({
  pairing_id: t.String({ pattern: '^[a-f0-9]{32}$' }),
  state: t.UnionEnum(
    [
      'awaiting_scan',
      'awaiting_approval',
      'approved',
      'delivered',
      'completed',
      'rejected',
      'cancelled',
      'expired',
    ],
    { default: undefined },
  ),
  expires_at: t.Integer({ maximum: 9007199254740991 }),
  server_time: t.Integer({ maximum: 9007199254740991 }),
  poll_interval: t.Literal(2),
  claim_id: t.Optional(t.String({ pattern: '^[a-f0-9]{32}$' })),
  comparison_code: t.Optional(t.String({ pattern: '^[0-9]{6}$' })),
  key_fingerprint: t.Optional(t.String({ pattern: '^[a-f0-9]{64}$' })),
  handoff: t.Optional(
    t.Object({
      version: t.Literal(1),
      algorithm: t.Literal('RSA-OAEP-256'),
      key_fingerprint: t.String(),
      ciphertext: t.String({
        description:
          'Base64url OAEP ciphertext of the 64 ASCII PAT characters. SHA-256, MGF1-SHA256, empty label.',
      }),
      server_url: t.String({ format: 'uri' }),
      username: t.String(),
      delivery_until: t.Integer({ maximum: 9007199254740991 }),
      credential_id: t.Integer({ maximum: 9007199254740991 }),
      credential_expires_at: t.Integer({ maximum: 9007199254740991 }),
    }),
  ),
})

export const DevicePairingCapabilitiesSchema = t.Object({
  type: t.Literal('teampass.device-pairing'),
  version: t.Literal(1),
  experimental: t.Literal(true),
  algorithm: t.Literal('RSA-OAEP-256'),
  key_bits: t.Literal(3072),
  credential_status: t.Optional(t.Literal(true)),
  credential_lifetime_days: t.Optional(t.Integer({ minimum: 1, maximum: 3650 })),
  ttl: t.Literal(180),
  poll_interval: t.Literal(2),
})

export const OfflineVaultPolicySchema = t.Object({
  enabled: t.Boolean({ description: 'The administrator allows offline vaults on this instance' }),
  allowed: t.Boolean({
    description:
      'enabled, the caller is not an administrator, and holds an allowed role. false: the client erases its copy',
  }),
  reason: t.Union([
    t.Union([t.Null(), t.Literal('disabled'), t.Literal('admin'), t.Literal('role_not_allowed')], {
      description: 'Why allowed is false; null when allowed',
    }),
    t.Null(),
  ]),
  retention_days: t.Object({
    max: t.Integer({
      minimum: 1,
      maximum: 365,
      description: 'Longest time a copy may live without a successful contact',
    }),
    default: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  totp_allowed: t.Boolean({
    description:
      'TOTP secrets may be kept in the copy. false: the client drops them before storing',
  }),
  personal_folders_allowed: t.Boolean({
    description: 'Items of personal folders may be kept in the copy',
  }),
  min_sync_interval_minutes: t.Integer({
    minimum: 15,
    maximum: 1440,
    description: 'Shortest interval between two automatic synchronizations',
  }),
})

export const SecureSendPolicySchema = t.Object({
  enabled: t.Boolean({
    description: 'One-time view links and secure_send_api_enabled are both on',
  }),
  item_send_allowed: t.Boolean({
    description:
      'enabled, and the caller is not an administrator (administrators have no item access)',
  }),
  note_send_allowed: t.Boolean({
    description:
      'enabled, and note sends are allowed by the administrator (every account, administrators included)',
  }),
  require_passphrase: t.Boolean(),
  passphrase_max_bytes: t.Literal(1024),
  note_max_bytes: t.Literal(16000, {
    description: 'Maximum size of a note, in UTF-8 bytes of its five members together',
  }),
  days: t.Object({
    max: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    default: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  views: t.Object({
    max: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
    default: t.Integer({ minimum: 1, maximum: 9007199254740991 }),
  }),
  public_address_available: t.Boolean({
    description:
      'A valid public Secure Send address is configured (public_address can be requested)',
  }),
  totp_allowed: t.Boolean({
    description: 'false for read-only accounts: include_totp is then ignored',
  }),
  email: t.Object({ allowed: t.Boolean(), configured: t.Boolean() }),
  sender_name_shown: t.Boolean({ description: "The recipient sees the sender's display name" }),
})

export const SecureSendNoteSchema = t.Object(
  {
    title: t.Optional(t.String({ description: 'Shown as the label' })),
    secret: t.Optional(t.String({ description: 'Shown as the password' })),
    note: t.Optional(t.String({ description: 'Shown as the description, line breaks kept' })),
    login: t.Optional(t.String()),
    url: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    description:
      'Content of a note send. Every member is an optional string (null = omitted); secret or note must be non-blank (else 400 empty_note). Together at most note_max_bytes UTF-8 bytes. title, login and url are trimmed.',
  },
)

export const SecureSendCreateBodySchema = t.Unknown()

export const SecureSendCreatedSchema = t.Object({
  id: t.Integer({
    maximum: 9007199254740991,
    description: 'Link identifier, the id of DELETE /secureSend/revoke',
  }),
  type: t.UnionEnum(['item', 'note'], { default: undefined }),
  url: t.String({
    format: 'uri',
    description: 'Bearer secret: anyone holding it (and the passphrase, if any) can open the link',
  }),
  item_id: t.Union([
    t.Integer({ maximum: 9007199254740991, description: 'null for a note' }),
    t.Null(),
  ]),
  expires_at: t.Integer({ maximum: 9007199254740991, description: 'Unix timestamp' }),
  max_views: t.Integer({ maximum: 9007199254740991 }),
  has_passphrase: t.Boolean(),
  public_address: t.Boolean(),
  totp_included: t.Boolean({ description: 'Always false for a note' }),
  description_truncated: t.Boolean({
    description:
      'The item description was shortened to fit the link storage (always false for a note)',
  }),
  email_queued: t.Boolean(),
})

export const SecureSendLinkSchema = t.Object({
  id: t.Integer({
    maximum: 9007199254740991,
    description: 'Link identifier, the id of DELETE /secureSend/revoke',
  }),
  type: t.UnionEnum(['item', 'note'], { default: undefined }),
  item_id: t.Union([
    t.Integer({ maximum: 9007199254740991, description: 'null for a note' }),
    t.Null(),
  ]),
  folder_id: t.Union([
    t.Integer({
      maximum: 9007199254740991,
      description: 'Current folder of the item; null for a note',
    }),
    t.Null(),
  ]),
  label: t.Union([
    t.String({
      description:
        'Current item label (HTML entities decoded: escape it when rendering); null for a note, whose title only exists inside the encrypted link',
    }),
    t.Null(),
  ]),
  has_passphrase: t.Boolean(),
  expires_at: t.Integer({ maximum: 9007199254740991, description: 'Unix timestamp' }),
  max_views: t.Integer({ maximum: 9007199254740991 }),
  remaining_views: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  suspended: t.Boolean({
    description:
      'The link cannot be opened while a policy forbids it (note sends disabled, or a passphrase now required); it still counts and can be revoked',
  }),
  email_status: t.Union([
    t.Union(
      [
        t.Null(),
        t.Literal('queued'),
        t.Literal('accepted'),
        t.Literal('failed'),
        t.Literal('not_sent'),
        t.Literal('unknown'),
      ],
      {
        description:
          'Email invitation outcome; null when the link was not emailed. accepted means accepted by the mail server, not delivered',
      },
    ),
    t.Null(),
  ]),
})

export const SecureSendRevokedSchema = t.Object({
  id: t.Integer({ maximum: 9007199254740991, description: 'Identifier of the revoked link' }),
})

export const SecureSendProblemSchema = t.Intersect([
  ProblemSchema,
  t.Object({
    reason: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description: 'Stable machine-readable cause; map it, not the detail text',
          default: undefined,
        },
      ),
    ),
  }),
])
