import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ProblemSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ default: 'about:blank' })),
    title: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    detail: Type.Optional(Type.String()),
    error: Type.Optional(Type.String()),
  },
  {
    ref: 'Problem',
    description:
      "RFC 9457 problem details; the legacy 'error' member duplicates 'detail' for backward compatibility.",
  },
)

export type Problem = Static<typeof ProblemSchema>

export const CustomFieldSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    title: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    masked: Type.Optional(Type.Integer()),
    value: Type.Optional(Type.String()),
  },
  {
    ref: 'CustomField',
    description:
      "A custom field value attached to an item. Fields restricted via 'Restrict Visibility to' (categories.role_visibility) are omitted entirely for users holding none of the required roles; their value is never decrypted nor returned. No admin bypass.",
  },
)

export type CustomField = Static<typeof CustomFieldSchema>

export const ItemSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    revision: Type.Optional(
      Type.Integer({
        description:
          'Monotonic revision of the item, bumped on every content change. Compare it against a cached copy to detect staleness; the larger value is the newer one.',
      }),
    ),
    revision_changed_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Unix UTC timestamp in seconds paired with revision. It changes on functional content revisions, never on reads or ciphertext-only rewrites; null means the date is unknown.',
        }),
        Type.Null(),
      ]),
    ),
    label: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    pwd: Type.Optional(Type.String({ description: 'Decrypted password' })),
    url: Type.Optional(Type.String()),
    login: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    viewed_no: Type.Optional(Type.Integer()),
    fa_icon: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    inactif: Type.Optional(Type.Integer()),
    perso: Type.Optional(Type.Integer()),
    id_tree: Type.Optional(Type.Integer()),
    folder_label: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    path: Type.Optional(Type.String()),
    totp: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    totp_algorithm: Type.Optional(
      Type.Union([Type.Literal('sha1'), Type.Literal('sha256'), Type.Literal('sha512')]),
    ),
    totp_digits: Type.Optional(Type.Union([Type.Literal(6), Type.Literal(8)])),
    totp_period: Type.Optional(Type.Integer({ minimum: 1, maximum: 86400 })),
    favicon_url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    tags: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    anyone_can_modify: Type.Optional(Type.String()),
    fields: Type.Optional(Type.Array(CustomFieldSchema)),
    renewal_period: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 36500,
        description:
          'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Ordinary renewal is inactive for all LAPR-linked items while the LAPR module is enabled.',
      }),
    ),
  },
  { ref: 'Item' },
)

export type Item = Static<typeof ItemSchema>

export const ItemSummarySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    revision: Type.Optional(
      Type.Integer({
        description:
          'Monotonic revision of the item, bumped on every content change. Compare it against a cached copy to detect staleness; the larger value is the newer one.',
      }),
    ),
    revision_changed_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Unix UTC timestamp in seconds paired with revision; null when the date is unknown.',
        }),
        Type.Null(),
      ]),
    ),
    label: Type.Optional(Type.String()),
    login: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    folder_id: Type.Optional(Type.Integer()),
    has_otp: Type.Optional(Type.Integer()),
    favicon_url: Type.Optional(Type.String()),
  },
  { ref: 'ItemSummary' },
)

export type ItemSummary = Static<typeof ItemSummarySchema>

export const ItemCreateBodySchema = Type.Object(
  {
    label: Type.String(),
    folder_id: Type.Integer(),
    password: Type.String(),
    description: Type.Optional(Type.String()),
    login: Type.String(),
    email: Type.String(),
    url: Type.String(),
    tags: Type.String(),
    anyone_can_modify: Type.Integer(),
    icon: Type.Optional(Type.String()),
    totp: Type.Optional(
      Type.String({ description: 'Base32 secret or otpauth://totp provisioning URI' }),
    ),
    totp_algorithm: Type.Optional(
      Type.Union([Type.Literal('sha1'), Type.Literal('sha256'), Type.Literal('sha512')], {
        default: 'sha1',
      }),
    ),
    totp_digits: Type.Optional(Type.Union([Type.Literal(6), Type.Literal(8)], { default: 6 })),
    totp_period: Type.Optional(Type.Integer({ minimum: 1, maximum: 86400, default: 30 })),
    fields: Type.Optional(
      Type.Array(
        Type.Object({ id: Type.Optional(Type.Integer()), value: Type.Optional(Type.String()) }),
      ),
    ),
    renewal_period: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 36500,
        description:
          'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Ordinary renewal is inactive for all LAPR-linked items while the LAPR module is enabled.',
        default: 0,
      }),
    ),
  },
  { ref: 'ItemCreateBody' },
)

export type ItemCreateBody = Static<typeof ItemCreateBodySchema>

export const ItemUpdateBodySchema = Type.Object(
  {
    id: Type.Integer(),
    revision: Type.Optional(
      Type.Integer({
        description:
          'Optional precondition, not an updatable field: the revision the edit was based on. The update is refused with 409 when the server has moved on since. Omitting it keeps the previous last-writer-wins behaviour.',
      }),
    ),
    label: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    login: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    tags: Type.Optional(Type.String()),
    anyone_can_modify: Type.Optional(Type.Integer()),
    icon: Type.Optional(Type.String()),
    folder_id: Type.Optional(Type.Integer()),
    totp: Type.Optional(
      Type.String({
        description:
          'Base32 secret, otpauth://totp provisioning URI, or an empty string to remove TOTP',
      }),
    ),
    totp_algorithm: Type.Optional(
      Type.Union([Type.Literal('sha1'), Type.Literal('sha256'), Type.Literal('sha512')]),
    ),
    totp_digits: Type.Optional(Type.Union([Type.Literal(6), Type.Literal(8)])),
    totp_period: Type.Optional(Type.Integer({ minimum: 1, maximum: 86400 })),
    fields: Type.Optional(
      Type.Array(
        Type.Object({ id: Type.Optional(Type.Integer()), value: Type.Optional(Type.String()) }),
      ),
    ),
    renewal_period: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 36500,
        description:
          'Stored individual password renewal period in days; 0 disables only the individual policy. Available for personal and shared items, independently of folder expiration. The shortest active item/folder period applies. This value is not the calculated effective period. Expiration is advisory and does not block authorized reading. Omission preserves the stored value. Changing the period does not reset password age. While LAPR is enabled, changing this value for a managed account or an endpoint connection credential returns HTTP 409; omitting it or resending the current value is allowed.',
      }),
    ),
  },
  { ref: 'ItemUpdateBody' },
)

export type ItemUpdateBody = Static<typeof ItemUpdateBodySchema>

export const FolderCreateBodySchema = Type.Any()

export type FolderCreateBody = Static<typeof FolderCreateBodySchema>

export const FolderUpdateBodySchema = Type.Object(
  {
    id: Type.Integer({ description: 'Folder id to update (required).' }),
    title: Type.Optional(Type.String()),
    parent_id: Type.Optional(
      Type.Integer({
        description:
          'New parent id (move). Cross-domain personal ↔ shared moves are rejected (422).',
      }),
    ),
    complexity: Type.Optional(
      Type.Union(
        [Type.Literal(0), Type.Literal(20), Type.Literal(38), Type.Literal(48), Type.Literal(60)],
        {
          description:
            'Password complexity level. Must be one of the TeamPass levels; any other value is rejected with 422.',
        },
      ),
    ),
    duration: Type.Optional(Type.Integer()),
    create_auth_without: Type.Optional(
      Type.Integer({
        description:
          "Allow item creation below the folder's minimum password strength (0/1). Omitted: preserve the current value, including when moving the folder.",
      }),
    ),
    edit_auth_without: Type.Optional(
      Type.Integer({
        description:
          "Allow item editing below the folder's minimum password strength (0/1). Omitted: preserve the current value, including when moving the folder.",
      }),
    ),
    deletion_protected: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description:
          'Administrative protection against accidental deletion (0/1). Only an administrator may change it. A protected folder also prevents deletion of an ancestor subtree containing it.',
      }),
    ),
    icon: Type.Optional(Type.String()),
    icon_selected: Type.Optional(Type.String()),
  },
  { ref: 'FolderUpdateBody' },
)

export type FolderUpdateBody = Static<typeof FolderUpdateBodySchema>

export const CreatedResultSchema = Type.Object(
  {
    error: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.String()),
    newId: Type.Optional(Type.Integer()),
    revision: Type.Optional(Type.Integer({ description: 'Revision allocated to the new item' })),
    revision_changed_at: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Unix UTC timestamp in seconds paired with the allocated revision; null when the date is unknown.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'CreatedResult' },
)

export type CreatedResult = Static<typeof CreatedResultSchema>

export const FolderUpdateResultSchema = Type.Object(
  {
    error: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
  },
  { ref: 'FolderUpdateResult' },
)

export type FolderUpdateResult = Static<typeof FolderUpdateResultSchema>

export const FolderDeleteResultSchema = Type.Object(
  {
    error: Type.Optional(Type.Boolean()),
    message: Type.Optional(Type.String()),
    deleted_folders: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Ids of the folder and every descendant that was soft-deleted.',
      }),
    ),
    deleted_items_count: Type.Optional(Type.Integer()),
  },
  { ref: 'FolderDeleteResult' },
)

export type FolderDeleteResult = Static<typeof FolderDeleteResultSchema>

export const FolderNodeSchema = Type.Cyclic(
  {
    FolderNodeSchema: Type.Object({
      id: Type.Optional(Type.Integer()),
      title: Type.Optional(Type.String()),
      isVisible: Type.Optional(Type.Boolean()),
      complexity: Type.Optional(
        Type.Union(
          [Type.Literal(0), Type.Literal(20), Type.Literal(38), Type.Literal(48), Type.Literal(60)],
          {
            description:
              'Minimum password strength required for items in this folder. 0 when no rule is set.',
          },
        ),
      ),
      childrens: Type.Optional(Type.Array(Type.Ref('FolderNodeSchema'))),
    }),
  },
  'FolderNodeSchema',
  { ref: 'FolderNode' },
)

export type FolderNode = Static<typeof FolderNodeSchema>

export const WritableFolderSchema = Type.Object(
  {
    id: Type.Integer(),
    label: Type.String(),
    level: Type.Integer(),
    parent_id: Type.Integer(),
    first_position: Type.Integer(),
    position: Type.Integer({
      description:
        'MPTT left bound. The list is already sorted on it; use it to restore tree order after a client-side re-sort.',
    }),
    complexity: Type.Union(
      [Type.Literal(0), Type.Literal(20), Type.Literal(38), Type.Literal(48), Type.Literal(60)],
      {
        description:
          'Minimum password strength required for items in this folder. 0 when no rule is set.',
      },
    ),
    is_readonly: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        '1 when the resolved item access type is R. ND/NE/NDNE are NOT read-only — check can_edit and can_delete.',
    }),
    access_type: Type.Union(
      [
        Type.Literal('R'),
        Type.Literal('W'),
        Type.Literal('NE'),
        Type.Literal('ND'),
        Type.Literal('NDNE'),
      ],
      {
        description:
          "Effective access level for items contained in this folder, least-permissive-wins across all the user's roles (R > NDNE > NE = ND > W).",
      },
    ),
    can_create: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        'Item right: 1 when the user may create an item in this folder (false only for R). This does not authorize creating a subfolder.',
    }),
    can_edit: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        'Item right: 1 when the user may edit existing items in this folder (false for NE, NDNE and R). This does not authorize renaming or moving the folder.',
    }),
    can_delete: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        'Item right: 1 when the user may delete items in this folder (false for ND, NDNE and R). This does not authorize deleting the folder.',
    }),
    is_personal: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        "1 when the folder is part of a personal folder tree; 0 for the shared domain. This endpoint only ever lists the caller's own personal folders, so in practice 1 means 'mine'.",
    }),
    is_personal_root: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        '1 for the protected root of the personal folder domain. A personal root cannot be renamed, moved or deleted.',
    }),
    deletion_protected: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description: '1 when this folder itself is protected against accidental deletion.',
    }),
    contains_deletion_protected: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        '1 when this folder or any descendant is protected, so deleting this subtree is blocked.',
    }),
    can_create_subfolder: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        'Folder-management hint: 1 when POST /folder/create may use this folder as its parent according to the current access, read-only state, API create permission and global folder-management rules. The create route performs the final validation.',
    }),
    can_rename_folder: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        'Folder-management hint: 1 when the source folder is eligible for rename according to the current access, read-only state, API update permission, global folder-management rules and personal-root protection. PUT /folder/update performs the final validation.',
    }),
    can_move_folder: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        'Folder-management hint for the source only: 1 when the source folder is eligible to move. PUT /folder/update separately validates the chosen destination, including access, read-only state, cycles, personal/shared domain boundaries and root permission.',
    }),
    can_delete_folder: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        'Folder-management hint: 1 when the source folder is eligible for deletion according to the current access, read-only state, API delete permission, global folder-management rules, personal-root protection and administrative deletion protection in its subtree. DELETE /folder/delete performs the final validation, including LAPR relationships at mutation time.',
    }),
  },
  { ref: 'WritableFolder' },
)

export type WritableFolder = Static<typeof WritableFolderSchema>

export const UserSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    login: Type.Optional(Type.String()),
    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    lastname: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    admin: Type.Optional(Type.Integer()),
    gestionnaire: Type.Optional(Type.Integer()),
    disabled: Type.Optional(Type.Integer()),
    last_connection_time: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    is_ready_for_usage: Type.Optional(Type.Integer()),
    personal_folder: Type.Optional(Type.Integer()),
    auth_type: Type.Optional(Type.String()),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const WebauthnCreateBodySchema = Type.Object(
  {
    item_id: Type.Integer({
      minimum: 1,
      description:
        "Existing item the passkey is attached to. It inherits the item's folder rights, restriction and recycle bin.",
    }),
    rp_id: Type.String({
      description:
        'Relying party id requested by the site (a domain, e.g. github.com). Must be the host of the client data origin or one of its parent domains.',
    }),
    rp_name: Type.Optional(Type.String({ maxLength: 255 })),
    user_handle: Type.String({
      pattern: '^[A-Za-z0-9_-]+$',
      description: 'Relying party user id (1 to 64 bytes), base64url.',
    }),
    user_name: Type.Optional(Type.String({ maxLength: 255 })),
    user_display_name: Type.Optional(Type.String({ maxLength: 255 })),
    pub_key_cred_params: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Integer(),
          Type.Object({ type: Type.Optional(Type.String()), alg: Type.Optional(Type.Integer()) }),
        ]),
        {
          description:
            'Algorithms accepted by the relying party, as COSE identifiers or PublicKeyCredentialParameters objects. ES256 (-7) must be among them; an empty list means the WebAuthn default.',
        },
      ),
    ),
    client_data_json: Type.String({
      pattern: '^[A-Za-z0-9_-]+$',
      description:
        "Client data JSON built by the extension (type webauthn.create), base64url. Its origin must be the tab's real origin, taken from the browser, never from the page.",
    }),
    user_verified: Type.Optional(
      Type.Boolean({
        description: 'Whether the extension verified the user (sets the UV flag).',
        default: false,
      }),
    ),
    excluded_credential_ids: Type.Optional(
      Type.Array(
        Type.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Credential id, base64url.' }),
        {
          maxItems: 100,
          description: 'excludeCredentials of the relying party. A match answers 409.',
        },
      ),
    ),
  },
  { ref: 'WebauthnCreateBody' },
)

export type WebauthnCreateBody = Static<typeof WebauthnCreateBodySchema>

export const WebauthnCreatedCredentialSchema = Type.Object(
  {
    id: Type.Integer({ description: 'TeamPass identifier of the passkey' }),
    item_id: Type.Integer(),
    rp_id: Type.String(),
    credential_id: Type.String({
      pattern: '^[A-Za-z0-9_-]+$',
      description: 'Server-generated credential id, also the rawId of the PublicKeyCredential.',
    }),
    user_handle: Type.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Relying party user id' }),
    attestation_object: Type.String({
      pattern: '^[A-Za-z0-9_-]+$',
      description: 'CBOR attestation object, format none.',
    }),
    authenticator_data: Type.String({
      pattern: '^[A-Za-z0-9_-]+$',
      description:
        'Authenticator data, for AuthenticatorAttestationResponse.getAuthenticatorData().',
    }),
    public_key: Type.String({
      pattern: '^[A-Za-z0-9_-]+$',
      description: 'DER SubjectPublicKeyInfo, for AuthenticatorAttestationResponse.getPublicKey().',
    }),
    public_key_algorithm: Type.Literal(-7),
    transports: Type.Array(Type.String()),
  },
  { ref: 'WebauthnCreatedCredential' },
)

export type WebauthnCreatedCredential = Static<typeof WebauthnCreatedCredentialSchema>

export const WebauthnCredentialSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    credential_id: Type.Optional(
      Type.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Credential id' }),
    ),
    rp_id: Type.Optional(Type.String()),
    rp_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    user_handle: Type.Optional(
      Type.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Relying party user id' }),
    ),
    user_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    user_display_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    item_id: Type.Optional(Type.Integer()),
    item_label: Type.Optional(Type.String()),
    folder_id: Type.Optional(Type.Integer()),
    created_at: Type.Optional(Type.Integer({ description: 'Unix UTC timestamp' })),
    last_used_at: Type.Optional(
      Type.Union([Type.Integer({ description: 'Unix UTC timestamp' }), Type.Null()]),
    ),
  },
  { ref: 'WebauthnCredential', description: 'Passkey metadata. Key material is never returned.' },
)

export type WebauthnCredential = Static<typeof WebauthnCredentialSchema>

export const WebauthnAssertBodySchema = Type.Object(
  {
    credential_id: Type.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Credential id' }),
    rp_id: Type.String({
      description: "Relying party id requested by the site. Must equal the passkey's.",
    }),
    client_data_json: Type.String({
      pattern: '^[A-Za-z0-9_-]+$',
      description:
        'Client data JSON built by the extension (type webauthn.get), base64url. Signed as is.',
    }),
    user_verified: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'WebauthnAssertBody' },
)

export type WebauthnAssertBody = Static<typeof WebauthnAssertBodySchema>

export const WebauthnAssertionSchema = Type.Object(
  {
    credential_id: Type.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Credential id' }),
    authenticator_data: Type.String({
      pattern: '^[A-Za-z0-9_-]+$',
      description: 'Authenticator data',
    }),
    signature: Type.String({
      pattern: '^[A-Za-z0-9_-]+$',
      description: 'DER ECDSA signature of authenticatorData ‖ SHA-256(clientDataJSON)',
    }),
    user_handle: Type.String({ pattern: '^[A-Za-z0-9_-]+$', description: 'Relying party user id' }),
  },
  { ref: 'WebauthnAssertion' },
)

export type WebauthnAssertion = Static<typeof WebauthnAssertionSchema>

export const DevicePairingClaimSchema = Type.Object(
  {
    pairing_id: Type.String({ pattern: '^[a-f0-9]{32}$' }),
    pairing_secret: Type.String({ pattern: '^[A-Za-z0-9_-]{43}$' }),
    challenge: Type.String({ pattern: '^[A-Za-z0-9_-]{43}$' }),
    public_key: Type.String({
      maxLength: 2048,
      description: 'Ephemeral RSA-3072 public PEM, exponent 65537; private keys are refused.',
    }),
    device_label: Type.String({ minLength: 1, maxLength: 128 }),
  },
  { ref: 'DevicePairingClaim' },
)

export type DevicePairingClaim = Static<typeof DevicePairingClaimSchema>

export const DevicePairingProofSchema = Type.Object(
  {
    pairing_id: Type.String({ pattern: '^[a-f0-9]{32}$' }),
    claim_id: Type.String({ pattern: '^[a-f0-9]{32}$' }),
    verifier: Type.String({ pattern: '^[A-Za-z0-9_-]{43}$' }),
  },
  { ref: 'DevicePairingProof' },
)

export type DevicePairingProof = Static<typeof DevicePairingProofSchema>

export const DevicePairingStateSchema = Type.Object(
  {
    pairing_id: Type.String({ pattern: '^[a-f0-9]{32}$' }),
    state: Type.Union([
      Type.Literal('awaiting_scan'),
      Type.Literal('awaiting_approval'),
      Type.Literal('approved'),
      Type.Literal('delivered'),
      Type.Literal('completed'),
      Type.Literal('rejected'),
      Type.Literal('cancelled'),
      Type.Literal('expired'),
    ]),
    expires_at: Type.Integer(),
    server_time: Type.Integer(),
    poll_interval: Type.Literal(2),
    claim_id: Type.Optional(Type.String({ pattern: '^[a-f0-9]{32}$' })),
    comparison_code: Type.Optional(Type.String({ pattern: '^[0-9]{6}$' })),
    key_fingerprint: Type.Optional(Type.String({ pattern: '^[a-f0-9]{64}$' })),
    handoff: Type.Optional(
      Type.Object({
        version: Type.Literal(1),
        algorithm: Type.Literal('RSA-OAEP-256'),
        key_fingerprint: Type.String(),
        ciphertext: Type.String({
          description:
            'Base64url OAEP ciphertext of the 64 ASCII PAT characters. SHA-256, MGF1-SHA256, empty label.',
        }),
        server_url: Type.String({ format: 'uri' }),
        username: Type.String(),
        delivery_until: Type.Integer(),
        credential_id: Type.Integer(),
        credential_expires_at: Type.Integer(),
      }),
    ),
  },
  { ref: 'DevicePairingState' },
)

export type DevicePairingState = Static<typeof DevicePairingStateSchema>

export const DevicePairingCapabilitiesSchema = Type.Object(
  {
    type: Type.Literal('teampass.device-pairing'),
    version: Type.Literal(1),
    experimental: Type.Literal(true),
    algorithm: Type.Literal('RSA-OAEP-256'),
    key_bits: Type.Literal(3072),
    credential_status: Type.Optional(Type.Literal(true)),
    credential_lifetime_days: Type.Optional(Type.Integer({ minimum: 1, maximum: 3650 })),
    ttl: Type.Literal(180),
    poll_interval: Type.Literal(2),
  },
  { ref: 'DevicePairingCapabilities' },
)

export type DevicePairingCapabilities = Static<typeof DevicePairingCapabilitiesSchema>

export const OfflineVaultPolicySchema = Type.Object(
  {
    enabled: Type.Boolean({
      description: 'The administrator allows offline vaults on this instance',
    }),
    allowed: Type.Boolean({
      description:
        'enabled, the caller is not an administrator, and holds an allowed role. false: the client erases its copy',
    }),
    reason: Type.Union([
      Type.Union(
        [Type.Literal('disabled'), Type.Literal('admin'), Type.Literal('role_not_allowed')],
        { description: 'Why allowed is false; null when allowed' },
      ),
      Type.Null(),
    ]),
    retention_days: Type.Object({
      max: Type.Integer({
        minimum: 1,
        maximum: 365,
        description: 'Longest time a copy may live without a successful contact',
      }),
      default: Type.Integer({ minimum: 1 }),
    }),
    totp_allowed: Type.Boolean({
      description:
        'TOTP secrets may be kept in the copy. false: the client drops them before storing',
    }),
    personal_folders_allowed: Type.Boolean({
      description: 'Items of personal folders may be kept in the copy',
    }),
    min_sync_interval_minutes: Type.Integer({
      minimum: 15,
      maximum: 1440,
      description: 'Shortest interval between two automatic synchronizations',
    }),
  },
  { ref: 'OfflineVaultPolicy' },
)

export type OfflineVaultPolicy = Static<typeof OfflineVaultPolicySchema>

export const SecureSendPolicySchema = Type.Object(
  {
    enabled: Type.Boolean({
      description: 'One-time view links and secure_send_api_enabled are both on',
    }),
    item_send_allowed: Type.Boolean({
      description:
        'enabled, and the caller is not an administrator (administrators have no item access)',
    }),
    note_send_allowed: Type.Boolean({
      description:
        'enabled, and note sends are allowed by the administrator (every account, administrators included)',
    }),
    require_passphrase: Type.Boolean(),
    passphrase_max_bytes: Type.Literal(1024),
    note_max_bytes: Type.Literal(16000, {
      description: 'Maximum size of a note, in UTF-8 bytes of its five members together',
    }),
    days: Type.Object({ max: Type.Integer({ minimum: 1 }), default: Type.Integer({ minimum: 1 }) }),
    views: Type.Object({
      max: Type.Integer({ minimum: 1 }),
      default: Type.Integer({ minimum: 1 }),
    }),
    public_address_available: Type.Boolean({
      description:
        'A valid public Secure Send address is configured (public_address can be requested)',
    }),
    totp_allowed: Type.Boolean({
      description: 'false for read-only accounts: include_totp is then ignored',
    }),
    email: Type.Object({ allowed: Type.Boolean(), configured: Type.Boolean() }),
    sender_name_shown: Type.Boolean({
      description: "The recipient sees the sender's display name",
    }),
  },
  { ref: 'SecureSendPolicy' },
)

export type SecureSendPolicy = Static<typeof SecureSendPolicySchema>

export const SecureSendNoteSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'Shown as the label' })),
    secret: Type.Optional(Type.String({ description: 'Shown as the password' })),
    note: Type.Optional(Type.String({ description: 'Shown as the description, line breaks kept' })),
    login: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
  },
  {
    ref: 'SecureSendNote',
    additionalProperties: false,
    description:
      'Content of a note send. Every member is an optional string (null = omitted); secret or note must be non-blank (else 400 empty_note). Together at most note_max_bytes UTF-8 bytes. title, login and url are trimmed.',
  },
)

export type SecureSendNote = Static<typeof SecureSendNoteSchema>

export const SecureSendCreateBodySchema = Type.Any()

export type SecureSendCreateBody = Static<typeof SecureSendCreateBodySchema>

export const SecureSendCreatedSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Link identifier, the id of DELETE /secureSend/revoke' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('note')]),
    url: Type.String({
      format: 'uri',
      description:
        'Bearer secret: anyone holding it (and the passphrase, if any) can open the link',
    }),
    item_id: Type.Union([Type.Integer({ description: 'null for a note' }), Type.Null()]),
    expires_at: Type.Integer({ description: 'Unix timestamp' }),
    max_views: Type.Integer(),
    has_passphrase: Type.Boolean(),
    public_address: Type.Boolean(),
    totp_included: Type.Boolean({ description: 'Always false for a note' }),
    description_truncated: Type.Boolean({
      description:
        'The item description was shortened to fit the link storage (always false for a note)',
    }),
    email_queued: Type.Boolean(),
  },
  { ref: 'SecureSendCreated' },
)

export type SecureSendCreated = Static<typeof SecureSendCreatedSchema>

export const SecureSendLinkSchema = Type.Object(
  {
    id: Type.Integer({ description: 'Link identifier, the id of DELETE /secureSend/revoke' }),
    type: Type.Union([Type.Literal('item'), Type.Literal('note')]),
    item_id: Type.Union([Type.Integer({ description: 'null for a note' }), Type.Null()]),
    folder_id: Type.Union([
      Type.Integer({ description: 'Current folder of the item; null for a note' }),
      Type.Null(),
    ]),
    label: Type.Union([
      Type.String({
        description:
          'Current item label (HTML entities decoded: escape it when rendering); null for a note, whose title only exists inside the encrypted link',
      }),
      Type.Null(),
    ]),
    has_passphrase: Type.Boolean(),
    expires_at: Type.Integer({ description: 'Unix timestamp' }),
    max_views: Type.Integer(),
    remaining_views: Type.Integer({ minimum: 0 }),
    suspended: Type.Boolean({
      description:
        'The link cannot be opened while a policy forbids it (note sends disabled, or a passphrase now required); it still counts and can be revoked',
    }),
    email_status: Type.Union([
      Type.Union(
        [
          Type.Literal('queued'),
          Type.Literal('accepted'),
          Type.Literal('failed'),
          Type.Literal('not_sent'),
          Type.Literal('unknown'),
        ],
        {
          description:
            'Email invitation outcome; null when the link was not emailed. accepted means accepted by the mail server, not delivered',
        },
      ),
      Type.Null(),
    ]),
  },
  { ref: 'SecureSendLink' },
)

export type SecureSendLink = Static<typeof SecureSendLinkSchema>

export const SecureSendRevokedSchema = Type.Object(
  { id: Type.Integer({ description: 'Identifier of the revoked link' }) },
  { ref: 'SecureSendRevoked' },
)

export type SecureSendRevoked = Static<typeof SecureSendRevokedSchema>

export const SecureSendProblemSchema = Type.Intersect(
  [
    ProblemSchema,
    Type.Object({
      reason: Type.Optional(
        Type.Union(
          [
            Type.Literal('secure_send_disabled'),
            Type.Literal('invalid_payload'),
            Type.Literal('invalid_email'),
            Type.Literal('empty_note'),
            Type.Literal('not_found'),
            Type.Literal('not_allowed'),
            Type.Literal('email_not_allowed'),
            Type.Literal('notes_not_allowed'),
            Type.Literal('passphrase_required'),
            Type.Literal('cannot_decrypt'),
            Type.Literal('totp_unusable'),
            Type.Literal('email_requires_https'),
            Type.Literal('email_rate_limited'),
            Type.Literal('email_not_configured'),
            Type.Literal('invalid_public_url'),
            Type.Literal('server_error'),
          ],
          { description: 'Stable machine-readable cause; map it, not the detail text' },
        ),
      ),
    }),
  ],
  { ref: 'SecureSendProblem' },
)

export type SecureSendProblem = Static<typeof SecureSendProblemSchema>

export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 0,
          () => 'must be >= 0',
        ),
        (value) => Number(value) <= 500,
        () => 'must be <= 500',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const OffsetParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
        (value) => Number(value) >= 0,
        () => 'must be >= 0',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const IdempotencyKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[!-~]+$', minLength: 1, maxLength: 128 })),
)

export const XTotalCountHeaderSchema = resolver(toStandardSchemaV1(Type.Integer()))
export const IdempotencyReplayedHeaderSchema = resolver(toStandardSchemaV1(Type.Literal('true')))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const JwtTokenResponse = {
  description: 'Authentication succeeded',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            token: Type.String(),
            teampass_version: Type.String({
              pattern: '^\\d+\\.\\d+\\.\\d+\\.\\d+$',
              description:
                'Complete TeamPass server release version returned in the response body, outside the JWT.',
              examples: ['3.2.1.2'],
            }),
            teampass_version_major: Type.String({
              pattern: '^\\d+\\.\\d+\\.\\d+$',
              description:
                'Base TeamPass server version (major.minor.patch) returned in the response body.',
              examples: ['3.2.1'],
            }),
            teampass_version_minor: Type.String({
              pattern: '^\\d+$',
              description:
                'Final TeamPass release revision component returned in the response body.',
              examples: ['2'],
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
        toStandardSchemaV1(
          Type.Object({
            extension_fqdn: Type.String(),
            extension_key: Type.String(),
            extension_url: Type.String(),
            teampass_version: Type.String({
              pattern: '^\\d+\\.\\d+\\.\\d+\\.\\d+$',
              description:
                'Complete TeamPass server release version, refreshed independently of authentication.',
              examples: ['3.2.1.2'],
            }),
            teampass_version_major: Type.String({
              pattern: '^\\d+\\.\\d+\\.\\d+$',
              description: 'Base TeamPass server version (major.minor.patch).',
              examples: ['3.2.1'],
            }),
            teampass_version_minor: Type.String({
              pattern: '^\\d+$',
              description: 'Final TeamPass release revision component.',
              examples: ['2'],
            }),
          }),
        ),
      ),
    },
  },
}
export const BadRequestResponse = {
  description: 'Missing or invalid parameters',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const UnauthorizedResponse = {
  description: 'Missing, invalid or expired credentials/token',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const ForbiddenResponse = {
  description: 'Permission denied',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const NotFoundResponse = {
  description: 'Resource not found',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const MethodNotAllowedResponse = {
  description: 'HTTP method not supported for this endpoint (Allow header lists supported methods)',
  headers: { Allow: { schema: resolver(toStandardSchemaV1(Type.String())) } },
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const ConflictResponse = {
  description: 'The resource changed while the request was being processed',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const UnprocessableEntityResponse = {
  description: 'Validation failed',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const InternalErrorResponse = {
  description: 'Internal server error',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const ApiDisabledResponse = {
  description: 'API disabled in TeamPass settings',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const RateLimitedResponse = {
  description: 'Rate limit exceeded (api_rate_limit_per_minute, per user and per IP)',
  headers: {
    'Retry-After': {
      description: 'Seconds to wait before retrying',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
  },
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
export const HttpsRequiredResponse = {
  description:
    'Request rejected because api_require_https is enabled and the request was sent over plain HTTP',
  content: { 'application/problem+json': { schema: resolver(toStandardSchemaV1(ProblemSchema)) } },
}
