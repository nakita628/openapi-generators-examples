import { Type, type Static } from 'typebox'

export const ComptageReponseEtatEtatSchema = Type.Object(
  {
    nb_caractere: Type.Optional(Type.String({ description: 'nombre de caractères' })),
    nb_sms: Type.Optional(Type.String({ description: 'nombre de sms nécessaires' })),
    tel: Type.Optional(Type.String({ description: 'numéro de téléphone' })),
  },
  { ref: 'ComptageReponse_etat_etat' },
)

export type ComptageReponseEtatEtat = Static<typeof ComptageReponseEtatEtatSchema>

export const ComptageReponseEtatSchema = Type.Object(
  { etat: Type.Optional(Type.Array(ComptageReponseEtatEtatSchema)) },
  { ref: 'ComptageReponse_etat' },
)

export type ComptageReponseEtat = Static<typeof ComptageReponseEtatSchema>

export const ComptageReponseSchema = Type.Object(
  { etat: Type.Optional(ComptageReponseEtatSchema) },
  { ref: 'ComptageReponse' },
)

export type ComptageReponse = Static<typeof ComptageReponseSchema>

export const ComptageRequestSchema = Type.Object(
  {
    comptage: Type.Optional(Type.Literal('1', { default: '1' })),
    date_envoi: Type.Optional(
      Type.String({
        description:
          "Date d'envoi au format YYYY-MM-DD hh:mm . Ce paramètre est optionnel, si il est omis l'envoi est réalisé immédiatement.",
      }),
    ),
    emetteur: Type.Optional(
      Type.String({
        description:
          "- L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères.\n\n- Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace.\n\n- Il ne peut pas comporter uniquement des chiffres. \n\n- Pour la modification de l'émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d'ajouter en fin de message le texte \"STOP XXXXX\". De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.\n",
      }),
    ),
    gmt_zone: Type.Optional(
      Type.Union(
        [
          Type.Literal('Pacific/Midway'),
          Type.Literal('America/Adak'),
          Type.Literal('Etc/GMT+10'),
          Type.Literal('Pacific/Marquesas'),
          Type.Literal('Pacific/Gambier'),
          Type.Literal('America/Anchorage'),
          Type.Literal('America/Ensenada'),
          Type.Literal('Etc/GMT+8'),
          Type.Literal('America/Los_Angeles'),
          Type.Literal('America/Denver'),
          Type.Literal('America/Chihuahua'),
          Type.Literal('America/Dawson_Creek'),
          Type.Literal('America/Belize'),
          Type.Literal('America/Cancun'),
          Type.Literal('Chile/EasterIsland'),
          Type.Literal('America/Chicago'),
          Type.Literal('America/New_York'),
          Type.Literal('America/Havana'),
          Type.Literal('America/Bogota'),
          Type.Literal('America/Caracas'),
          Type.Literal('America/Santiago'),
          Type.Literal('America/La_Paz'),
          Type.Literal('Atlantic/Stanley'),
          Type.Literal('America/Campo_Grande'),
          Type.Literal('America/Goose_Bay'),
          Type.Literal('America/Glace_Bay'),
          Type.Literal('America/St_Johns'),
          Type.Literal('America/Araguaina'),
          Type.Literal('America/Montevideo'),
          Type.Literal('America/Miquelon'),
          Type.Literal('America/Godthab'),
          Type.Literal('America/Argentina/Buenos_Aires'),
          Type.Literal('America/Sao_Paulo'),
          Type.Literal('America/Noronha'),
          Type.Literal('Atlantic/Cape_Verde'),
          Type.Literal('Atlantic/Azores'),
          Type.Literal('Europe/Belfast'),
          Type.Literal('Europe/Dublin'),
          Type.Literal('Europe/Lisbon'),
          Type.Literal('Europe/London'),
          Type.Literal('Africa/Abidjan'),
          Type.Literal('Europe/Amsterdam'),
          Type.Literal('Europe/Belgrade'),
          Type.Literal('Europe/Brussels'),
          Type.Literal('Africa/Algiers'),
          Type.Literal('Africa/Windhoek'),
          Type.Literal('Asia/Beirut'),
          Type.Literal('Africa/Cairo'),
          Type.Literal('Asia/Gaza'),
          Type.Literal('Africa/Blantyre'),
          Type.Literal('Asia/Jerusalem'),
          Type.Literal('Europe/Minsk'),
          Type.Literal('Asia/Damascus'),
          Type.Literal('Europe/Moscow'),
          Type.Literal('Africa/Addis_Ababa'),
          Type.Literal('Asia/Tehran'),
          Type.Literal('Asia/Dubai'),
          Type.Literal('Asia/Yerevan'),
          Type.Literal('Asia/Kabul'),
          Type.Literal('Asia/Yekaterinburg'),
          Type.Literal('Asia/Tashkent'),
          Type.Literal('Asia/Kolkata'),
          Type.Literal('Asia/Katmandu'),
          Type.Literal('Asia/Dhaka'),
          Type.Literal('Asia/Novosibirsk'),
          Type.Literal('Asia/Rangoon'),
          Type.Literal('Asia/Bangkok'),
          Type.Literal('Asia/Krasnoyarsk'),
          Type.Literal('Asia/Hong_Kong'),
          Type.Literal('Asia/Irkutsk'),
          Type.Literal('Australia/Perth'),
          Type.Literal('Australia/Eucla'),
          Type.Literal('Asia/Tokyo'),
          Type.Literal('Asia/Seoul'),
          Type.Literal('Asia/Yakutsk'),
          Type.Literal('Australia/Adelaide'),
          Type.Literal('Australia/Darwin'),
          Type.Literal('Australia/Brisbane'),
          Type.Literal('Australia/Hobart'),
          Type.Literal('Asia/Vladivostok'),
          Type.Literal('Australia/Lord_Howe'),
          Type.Literal('Etc/GMT-11'),
          Type.Literal('Asia/Magadan'),
          Type.Literal('Pacific/Norfolk'),
          Type.Literal('Asia/Anadyr'),
          Type.Literal('Pacific/Auckland'),
          Type.Literal('Etc/GMT-12'),
          Type.Literal('Pacific/Chatham'),
          Type.Literal('Pacific/Tongatapu'),
          Type.Literal('Pacific/Kiritimati'),
        ],
        { description: "Fuseau horaire de la date d'envoi" },
      ),
    ),
    keyid: Type.String({ description: 'Clé API' }),
    nostop: Type.Optional(
      Type.String({
        description:
          'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
      }),
    ),
    num: Type.String({
      description:
        'Numero de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
    }),
    numAzur: Type.Optional(Type.Literal('1')),
    sms: Type.String({
      description:
        "Message à envoyer aux destinataires. Le message doit être encodé au format utf-8 et ne contenir que des caractères existant dans l'alphabet GSM. Il est également possible d'envoyer (à l'étranger uniquement) des SMS en UCS-2, cf paramètre ucs2 pour plus de détails.",
    }),
    smslong: Type.Optional(
      Type.Literal('999', {
        description:
          'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué\nde plusieurs SMS.\nIl est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918\ncaractères par message.\nPour des raisons technique, la limite par SMS concaténé étant de 153 caractères.\nEn cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères\ndu « STOP SMS ».\nPour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999"\n',
        default: '999',
      }),
    ),
    tracker: Type.Optional(
      Type.String({
        description:
          'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
      }),
    ),
    ucs2: Type.Optional(
      Type.String({
        description:
          'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur\nles numéros hors France métropolitaine.\nPour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1"\nDu fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu\ndes 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.\n',
      }),
    ),
  },
  {
    ref: 'ComptageRequest',
    examples: [
      {
        comptage: '1',
        emetteur: 'iSendPro',
        keyid: 'VOTRE_KEYID',
        num: '0600123456',
        sms: 'Bonjour! Bienvenue sur iSendPro!',
      },
    ],
  },
)

export type ComptageRequest = Static<typeof ComptageRequestSchema>

export const CreditResponseEtatSchema = Type.Object(
  {
    credit: Type.Optional(Type.Number({ description: 'Montant du crédit restant' })),
    quantite: Type.Optional(
      Type.String({
        description: 'Equivalence du crédit en nombre de SMS vers la France Métropolitaine.',
      }),
    ),
  },
  { ref: 'CreditResponse_etat' },
)

export type CreditResponseEtat = Static<typeof CreditResponseEtatSchema>

export const CreditResponseSchema = Type.Object(
  { etat: Type.Optional(CreditResponseEtatSchema) },
  { ref: 'CreditResponse' },
)

export type CreditResponse = Static<typeof CreditResponseSchema>

export const ErreurEtatEtatSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description:
          'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'Libellé associé au code de retour' })),
  },
  { ref: 'Erreur_etat_etat' },
)

export type ErreurEtatEtat = Static<typeof ErreurEtatEtatSchema>

export const ErreurEtatSchema = Type.Object(
  { etat: Type.Optional(Type.Array(ErreurEtatEtatSchema)) },
  { ref: 'Erreur_etat' },
)

export type ErreurEtat = Static<typeof ErreurEtatSchema>

export const ErreurSchema = Type.Object(
  { etat: Type.Optional(ErreurEtatSchema) },
  { ref: 'Erreur' },
)

export type Erreur = Static<typeof ErreurSchema>

export const HLRReponseEtatEtatSchema = Type.Object(
  {
    operateur: Type.String({ description: 'Opérateur associé (si numéro valide)' }),
    tel: Type.String({ description: 'Numero de téléphone concerné' }),
  },
  { ref: 'HLRReponse_etat_etat' },
)

export type HLRReponseEtatEtat = Static<typeof HLRReponseEtatEtatSchema>

export const HLRReponseEtatSchema = Type.Object(
  { etat: Type.Array(HLRReponseEtatEtatSchema, { description: 'liste des retours' }) },
  { ref: 'HLRReponse_etat' },
)

export type HLRReponseEtat = Static<typeof HLRReponseEtatSchema>

export const HLRReponseSchema = Type.Object(
  { etat: Type.Optional(HLRReponseEtatSchema) },
  { ref: 'HLRReponse' },
)

export type HLRReponse = Static<typeof HLRReponseSchema>

export const HLRrequestSchema = Type.Object(
  {
    getHLR: Type.Optional(Type.Literal('1', { description: 'Doit valoir "1"', default: '1' })),
    keyid: Type.String({ description: 'Clé API' }),
    num: Type.Array(
      Type.String({ description: 'numéro au format national français ou international' }),
      { description: 'liste de numéros de téléphone' },
    ),
  },
  {
    ref: 'HLRrequest',
    examples: [{ getHLR: '1', keyid: 'VOTRE_KEYID', num: ['06123456789', '06345687899'] }],
  },
)

export type HLRrequest = Static<typeof HLRrequestSchema>

export const LISTENOIREReponseEtatEtatSchema = Type.Object(
  {
    listeNoire: Type.String({ description: 'Doit valoir "OK"' }),
    tel: Type.String({
      description:
        'Numéro de téléphone à placer en liste noire. Format national Français ou international.',
    }),
  },
  { ref: 'LISTENOIREReponse_etat_etat' },
)

export type LISTENOIREReponseEtatEtat = Static<typeof LISTENOIREReponseEtatEtatSchema>

export const LISTENOIREReponseEtatSchema = Type.Object(
  { etat: Type.Array(LISTENOIREReponseEtatEtatSchema) },
  { ref: 'LISTENOIREReponse_etat' },
)

export type LISTENOIREReponseEtat = Static<typeof LISTENOIREReponseEtatSchema>

export const LISTENOIREReponseSchema = Type.Object(
  { etat: Type.Optional(LISTENOIREReponseEtatSchema) },
  { ref: 'LISTENOIREReponse' },
)

export type LISTENOIREReponse = Static<typeof LISTENOIREReponseSchema>

export const REPERTOIREcreatereponseEtatEtatSchema = Type.Object(
  {
    code: Type.String({
      description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
    }),
    message: Type.Optional(Type.String({ description: 'Libellé associé au code retour.' })),
    repertoireId: Type.Optional(Type.String({ description: 'repertoireId du repertoire crée.' })),
  },
  { ref: 'REPERTOIREcreatereponse_etat_etat' },
)

export type REPERTOIREcreatereponseEtatEtat = Static<typeof REPERTOIREcreatereponseEtatEtatSchema>

export const REPERTOIREcreatereponseEtatSchema = Type.Object(
  { etat: Type.Optional(Type.Array(REPERTOIREcreatereponseEtatEtatSchema)) },
  { ref: 'REPERTOIREcreatereponse_etat' },
)

export type REPERTOIREcreatereponseEtat = Static<typeof REPERTOIREcreatereponseEtatSchema>

export const REPERTOIREcreatereponseSchema = Type.Object(
  { etat: Type.Optional(REPERTOIREcreatereponseEtatSchema) },
  { ref: 'REPERTOIREcreatereponse' },
)

export type REPERTOIREcreatereponse = Static<typeof REPERTOIREcreatereponseSchema>

export const REPERTOIREcreaterequestSchema = Type.Object(
  {
    keyid: Type.String({ description: 'Clé API' }),
    repertoireEdit: Type.Optional(
      Type.Literal('create', {
        description: 'Action à réaliser doit valoir "create" ici.',
        default: 'create',
      }),
    ),
    repertoireNom: Type.String({ description: 'Nom du répertoire (libellé) à créer' }),
  },
  {
    ref: 'REPERTOIREcreaterequest',
    examples: [
      { keyid: 'VOTRE_KEYID', repertoireEdit: 'create', repertoireNom: 'Repertoire de test' },
    ],
  },
)

export type REPERTOIREcreaterequest = Static<typeof REPERTOIREcreaterequestSchema>

export const REPERTOIREmodifreponseEtatEtatSchema = Type.Object(
  {
    code: Type.String({
      description: 'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
    }),
    message: Type.Optional(Type.String({ description: 'Libellé associé au code retour.' })),
    repertoireId: Type.Optional(
      Type.String({ description: "repertoireId passé en argument lors de l'appel" }),
    ),
    tel: Type.Optional(Type.String({ description: 'Numéro de téléphone' })),
  },
  {
    ref: 'REPERTOIREmodifreponse_etat_etat',
    description: 'Tableau de code retour. Si succès, un code retour distinct par numéro soumis.',
  },
)

export type REPERTOIREmodifreponseEtatEtat = Static<typeof REPERTOIREmodifreponseEtatEtatSchema>

export const REPERTOIREmodifreponseEtatSchema = Type.Object(
  { etat: Type.Optional(Type.Array(REPERTOIREmodifreponseEtatEtatSchema)) },
  { ref: 'REPERTOIREmodifreponse_etat' },
)

export type REPERTOIREmodifreponseEtat = Static<typeof REPERTOIREmodifreponseEtatSchema>

export const REPERTOIREmodifreponseSchema = Type.Object(
  { etat: Type.Optional(REPERTOIREmodifreponseEtatSchema) },
  { ref: 'REPERTOIREmodifreponse' },
)

export type REPERTOIREmodifreponse = Static<typeof REPERTOIREmodifreponseSchema>

export const REPERTOIREmodifrequestSchema = Type.Object(
  {
    champ1: Type.Optional(
      Type.Array(Type.String({ description: 'Nom des contacts' }), {
        description: 'Noms des contact',
      }),
    ),
    champ10: Type.Optional(
      Type.Array(Type.String({ description: 'Champ I' }), { description: 'Champs I des contacts' }),
    ),
    champ11: Type.Optional(
      Type.Array(Type.String({ description: 'Champ J' }), { description: 'Champs J des contacts' }),
    ),
    champ12: Type.Optional(
      Type.Array(Type.String({ description: 'Champ K' }), { description: 'Champs K des contacts' }),
    ),
    champ13: Type.Optional(
      Type.Array(Type.String({ description: 'Champ L' }), { description: 'Champs L des contacts' }),
    ),
    champ14: Type.Optional(
      Type.Array(Type.String({ description: 'Champ M' }), { description: 'Champs M des contacts' }),
    ),
    champ15: Type.Optional(
      Type.Array(Type.String({ description: 'Champ N' }), { description: 'Champs N des contacts' }),
    ),
    champ16: Type.Optional(
      Type.Array(Type.String({ description: 'Champ O' }), { description: 'Champs O des contacts' }),
    ),
    champ17: Type.Optional(
      Type.Array(Type.String({ description: 'Champ P' }), { description: 'Champs P des contacts' }),
    ),
    champ18: Type.Optional(
      Type.Array(Type.String({ description: 'Champ Q' }), { description: 'Champs Q des contacts' }),
    ),
    champ19: Type.Optional(
      Type.Array(Type.String({ description: 'Champ R' }), { description: 'Champs R des contacts' }),
    ),
    champ2: Type.Optional(
      Type.Array(Type.String({ description: 'Champ A' }), { description: 'Champs A des contacts' }),
    ),
    champ20: Type.Optional(
      Type.Array(Type.String({ description: 'Champ S' }), { description: 'Champs S des contacts' }),
    ),
    champ21: Type.Optional(
      Type.Array(Type.String({ description: 'Champ T' }), { description: 'Champs T des contacts' }),
    ),
    champ22: Type.Optional(
      Type.Array(Type.String({ description: 'Champ U' }), { description: 'Champs U des contacts' }),
    ),
    champ23: Type.Optional(
      Type.Array(Type.String({ description: 'Champ V' }), { description: 'Champs V des contacts' }),
    ),
    champ24: Type.Optional(
      Type.Array(Type.String({ description: 'Champ W' }), { description: 'Champs W des contacts' }),
    ),
    champ25: Type.Optional(
      Type.Array(Type.String({ description: 'Champ X' }), { description: 'Champs X des contacts' }),
    ),
    champ26: Type.Optional(
      Type.Array(Type.String({ description: 'Champ Y' }), { description: 'Champs Y des contacts' }),
    ),
    champ27: Type.Optional(
      Type.Array(Type.String({ description: 'Champ Z' }), { description: 'Champs Z des contacts' }),
    ),
    champ3: Type.Optional(
      Type.Array(Type.String({ description: 'Champ B' }), { description: 'Champs B des contacts' }),
    ),
    champ4: Type.Optional(
      Type.Array(Type.String({ description: 'Champ C' }), { description: 'Champs C des contacts' }),
    ),
    champ5: Type.Optional(
      Type.Array(Type.String({ description: 'Champ D' }), { description: 'Champs D des contacts' }),
    ),
    champ6: Type.Optional(
      Type.Array(Type.String({ description: 'Champ E' }), { description: 'Champs E des contacts' }),
    ),
    champ7: Type.Optional(
      Type.Array(Type.String({ description: 'Champ F' }), { description: 'Champs F des contacts' }),
    ),
    champ8: Type.Optional(
      Type.Array(Type.String({ description: 'Champ G' }), { description: 'Champs G des contacts' }),
    ),
    champ9: Type.Optional(
      Type.Array(Type.String({ description: 'Champ H' }), { description: 'Champs H des contacts' }),
    ),
    keyid: Type.String({ description: 'Clé API' }),
    num: Type.Array(
      Type.String({ description: 'Numéro de téléphone au format national ou international' }),
      { description: 'liste des numéros des téléphone à ajouter ou supprimer' },
    ),
    repertoireEdit: Type.Union([Type.Literal('add'), Type.Literal('del')], {
      description:
        'action à réaliser, "add" pour l\'ajout de numéros, "del" pour la suppression de numéros',
    }),
    repertoireId: Type.String({ description: 'repertoireId du répertoire cible' }),
  },
  {
    ref: 'REPERTOIREmodifrequest',
    examples: [
      {
        keyid: 'VOTRE_KEYID',
        num: ['06123456789', '07123456789'],
        repertoireEdit: 'add',
        repertoireId: 'VOTRE_REPERTOIRE_ID',
      },
    ],
  },
)

export type REPERTOIREmodifrequest = Static<typeof REPERTOIREmodifrequestSchema>

export const SMSReponseEtatEtatSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Integer({
        description:
          'Code retour. Voir "tableau des code retour" dans l\'annexe de la documentation',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'Libellé associé au code de retour' })),
    smslong: Type.Optional(Type.String({ description: 'Nombre de SMS longs facturés' })),
    tel: Type.Optional(Type.String({ description: 'Numero de téléphone concerné' })),
  },
  { ref: 'SMSReponse_etat_etat' },
)

export type SMSReponseEtatEtat = Static<typeof SMSReponseEtatEtatSchema>

export const SMSReponseEtatSchema = Type.Object(
  { etat: Type.Optional(Type.Array(SMSReponseEtatEtatSchema)) },
  { ref: 'SMSReponse_etat' },
)

export type SMSReponseEtat = Static<typeof SMSReponseEtatSchema>

export const SMSReponseSchema = Type.Object(
  { etat: Type.Optional(SMSReponseEtatSchema) },
  { ref: 'SMSReponse' },
)

export type SMSReponse = Static<typeof SMSReponseSchema>

export const SMSRequestSchema = Type.Object(
  {
    date_envoi: Type.Optional(
      Type.String({ description: "Paramètre optionnel, date d'envoi au format YYYY-MM-DD hh:mm" }),
    ),
    emetteur: Type.Optional(
      Type.String({
        description:
          "L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères. Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace. Il ne peut pas comporter uniquement des chiffres. Pour la modification de l’émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d’ajouter en fin de message le texte suivant : STOP XXXXX De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.",
      }),
    ),
    gmt_zone: Type.Optional(
      Type.Union(
        [
          Type.Literal('Pacific/Midway'),
          Type.Literal('America/Adak'),
          Type.Literal('Etc/GMT+10'),
          Type.Literal('Pacific/Marquesas'),
          Type.Literal('Pacific/Gambier'),
          Type.Literal('America/Anchorage'),
          Type.Literal('America/Ensenada'),
          Type.Literal('Etc/GMT+8'),
          Type.Literal('America/Los_Angeles'),
          Type.Literal('America/Denver'),
          Type.Literal('America/Chihuahua'),
          Type.Literal('America/Dawson_Creek'),
          Type.Literal('America/Belize'),
          Type.Literal('America/Cancun'),
          Type.Literal('Chile/EasterIsland'),
          Type.Literal('America/Chicago'),
          Type.Literal('America/New_York'),
          Type.Literal('America/Havana'),
          Type.Literal('America/Bogota'),
          Type.Literal('America/Caracas'),
          Type.Literal('America/Santiago'),
          Type.Literal('America/La_Paz'),
          Type.Literal('Atlantic/Stanley'),
          Type.Literal('America/Campo_Grande'),
          Type.Literal('America/Goose_Bay'),
          Type.Literal('America/Glace_Bay'),
          Type.Literal('America/St_Johns'),
          Type.Literal('America/Araguaina'),
          Type.Literal('America/Montevideo'),
          Type.Literal('America/Miquelon'),
          Type.Literal('America/Godthab'),
          Type.Literal('America/Argentina/Buenos_Aires'),
          Type.Literal('America/Sao_Paulo'),
          Type.Literal('America/Noronha'),
          Type.Literal('Atlantic/Cape_Verde'),
          Type.Literal('Atlantic/Azores'),
          Type.Literal('Europe/Belfast'),
          Type.Literal('Europe/Dublin'),
          Type.Literal('Europe/Lisbon'),
          Type.Literal('Europe/London'),
          Type.Literal('Africa/Abidjan'),
          Type.Literal('Europe/Amsterdam'),
          Type.Literal('Europe/Belgrade'),
          Type.Literal('Europe/Brussels'),
          Type.Literal('Africa/Algiers'),
          Type.Literal('Africa/Windhoek'),
          Type.Literal('Asia/Beirut'),
          Type.Literal('Africa/Cairo'),
          Type.Literal('Asia/Gaza'),
          Type.Literal('Africa/Blantyre'),
          Type.Literal('Asia/Jerusalem'),
          Type.Literal('Europe/Minsk'),
          Type.Literal('Asia/Damascus'),
          Type.Literal('Europe/Moscow'),
          Type.Literal('Africa/Addis_Ababa'),
          Type.Literal('Asia/Tehran'),
          Type.Literal('Asia/Dubai'),
          Type.Literal('Asia/Yerevan'),
          Type.Literal('Asia/Kabul'),
          Type.Literal('Asia/Yekaterinburg'),
          Type.Literal('Asia/Tashkent'),
          Type.Literal('Asia/Kolkata'),
          Type.Literal('Asia/Katmandu'),
          Type.Literal('Asia/Dhaka'),
          Type.Literal('Asia/Novosibirsk'),
          Type.Literal('Asia/Rangoon'),
          Type.Literal('Asia/Bangkok'),
          Type.Literal('Asia/Krasnoyarsk'),
          Type.Literal('Asia/Hong_Kong'),
          Type.Literal('Asia/Irkutsk'),
          Type.Literal('Australia/Perth'),
          Type.Literal('Australia/Eucla'),
          Type.Literal('Asia/Tokyo'),
          Type.Literal('Asia/Seoul'),
          Type.Literal('Asia/Yakutsk'),
          Type.Literal('Australia/Adelaide'),
          Type.Literal('Australia/Darwin'),
          Type.Literal('Australia/Brisbane'),
          Type.Literal('Australia/Hobart'),
          Type.Literal('Asia/Vladivostok'),
          Type.Literal('Australia/Lord_Howe'),
          Type.Literal('Etc/GMT-11'),
          Type.Literal('Asia/Magadan'),
          Type.Literal('Pacific/Norfolk'),
          Type.Literal('Asia/Anadyr'),
          Type.Literal('Pacific/Auckland'),
          Type.Literal('Etc/GMT-12'),
          Type.Literal('Pacific/Chatham'),
          Type.Literal('Pacific/Tongatapu'),
          Type.Literal('Pacific/Kiritimati'),
        ],
        { description: "Fuseau horaire de la date d'envoi" },
      ),
    ),
    keyid: Type.String({ description: 'Clé API' }),
    nostop: Type.Optional(
      Type.String({
        description:
          'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
      }),
    ),
    num: Type.Array(
      Type.String({
        description:
          'Numeros de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
      }),
    ),
    numAzur: Type.Optional(Type.Literal('1')),
    repertoireId: Type.Optional(Type.String({ description: 'Id du repertoire' })),
    sms: Type.Array(
      Type.String({
        description:
          'Message à envoyer aux destinataires. Il peut y avoir un seul message ou 1 message par destintaire différent.',
      }),
    ),
    smslong: Type.Optional(
      Type.String({
        description:
          'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué de plusieurs SMS. Il est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918 caractères par message. Pour des raisons technique, la limite par SMS concaténé étant de 153 caractères. En cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères du « STOP SMS ». Pour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999" ',
      }),
    ),
    tracker: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
        }),
      ),
    ),
    ucs2: Type.Optional(
      Type.String({
        description:
          'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur les numéros hors France métropolitaine. Pour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1" Du fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu des 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.',
      }),
    ),
  },
  {
    ref: 'SMSRequest',
    examples: [
      {
        emetteur: 'iSendPro',
        keyid: 'VOTRE_KEYID',
        num: ['0600123456', '0612345678'],
        sms: 'Bonjour! Bienvenue sur iSendPro!',
      },
    ],
  },
)

export type SMSRequest = Static<typeof SMSRequestSchema>

export const ShortlinkRequestSchema = Type.Object(
  { keyid: Type.String(), shortlink: Type.String() },
  { ref: 'ShortlinkRequest' },
)

export type ShortlinkRequest = Static<typeof ShortlinkRequestSchema>

export const ShortlinkResponseSchema = Type.Object(
  {
    etat: Type.Optional(
      Type.Object({
        etat: Type.Optional(
          Type.Array(
            Type.Object({
              code: Type.Optional(Type.Number()),
              message: Type.Optional(Type.String()),
              shortlink: Type.Optional(Type.String()),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'ShortlinkResponse' },
)

export type ShortlinkResponse = Static<typeof ShortlinkResponseSchema>

export const SmsUniqueRequestSchema = Type.Object(
  {
    date_envoi: Type.Optional(
      Type.String({
        description:
          "Date d'envoi au format YYYY-MM-DD hh:mm . Ce paramètre est optionnel, si il est omis l'envoi est réalisé immédiatement.",
      }),
    ),
    emetteur: Type.Optional(
      Type.String({
        description:
          "- L'emetteur doit être une chaîne alphanumérique comprise entre 4 et 11 caractères.\n\n- Les caractères acceptés sont les chiffres entre 0 et 9, les lettres entre A et Z et l’espace.\n\n- Il ne peut pas comporter uniquement des chiffres. \n\n- Pour la modification de l'émetteur et dans le cadre de campagnes commerciales, les opérateurs imposent contractuellement d'ajouter en fin de message le texte \"STOP XXXXX\". De ce fait, le message envoyé ne pourra excéder une longueur de 148 caractères au lieu des 160 caractères, le « STOP » étant rajouté automatiquement.\n",
      }),
    ),
    gmt_zone: Type.Optional(
      Type.Union(
        [
          Type.Literal('Pacific/Midway'),
          Type.Literal('America/Adak'),
          Type.Literal('Etc/GMT+10'),
          Type.Literal('Pacific/Marquesas'),
          Type.Literal('Pacific/Gambier'),
          Type.Literal('America/Anchorage'),
          Type.Literal('America/Ensenada'),
          Type.Literal('Etc/GMT+8'),
          Type.Literal('America/Los_Angeles'),
          Type.Literal('America/Denver'),
          Type.Literal('America/Chihuahua'),
          Type.Literal('America/Dawson_Creek'),
          Type.Literal('America/Belize'),
          Type.Literal('America/Cancun'),
          Type.Literal('Chile/EasterIsland'),
          Type.Literal('America/Chicago'),
          Type.Literal('America/New_York'),
          Type.Literal('America/Havana'),
          Type.Literal('America/Bogota'),
          Type.Literal('America/Caracas'),
          Type.Literal('America/Santiago'),
          Type.Literal('America/La_Paz'),
          Type.Literal('Atlantic/Stanley'),
          Type.Literal('America/Campo_Grande'),
          Type.Literal('America/Goose_Bay'),
          Type.Literal('America/Glace_Bay'),
          Type.Literal('America/St_Johns'),
          Type.Literal('America/Araguaina'),
          Type.Literal('America/Montevideo'),
          Type.Literal('America/Miquelon'),
          Type.Literal('America/Godthab'),
          Type.Literal('America/Argentina/Buenos_Aires'),
          Type.Literal('America/Sao_Paulo'),
          Type.Literal('America/Noronha'),
          Type.Literal('Atlantic/Cape_Verde'),
          Type.Literal('Atlantic/Azores'),
          Type.Literal('Europe/Belfast'),
          Type.Literal('Europe/Dublin'),
          Type.Literal('Europe/Lisbon'),
          Type.Literal('Europe/London'),
          Type.Literal('Africa/Abidjan'),
          Type.Literal('Europe/Amsterdam'),
          Type.Literal('Europe/Belgrade'),
          Type.Literal('Europe/Brussels'),
          Type.Literal('Africa/Algiers'),
          Type.Literal('Africa/Windhoek'),
          Type.Literal('Asia/Beirut'),
          Type.Literal('Africa/Cairo'),
          Type.Literal('Asia/Gaza'),
          Type.Literal('Africa/Blantyre'),
          Type.Literal('Asia/Jerusalem'),
          Type.Literal('Europe/Minsk'),
          Type.Literal('Asia/Damascus'),
          Type.Literal('Europe/Moscow'),
          Type.Literal('Africa/Addis_Ababa'),
          Type.Literal('Asia/Tehran'),
          Type.Literal('Asia/Dubai'),
          Type.Literal('Asia/Yerevan'),
          Type.Literal('Asia/Kabul'),
          Type.Literal('Asia/Yekaterinburg'),
          Type.Literal('Asia/Tashkent'),
          Type.Literal('Asia/Kolkata'),
          Type.Literal('Asia/Katmandu'),
          Type.Literal('Asia/Dhaka'),
          Type.Literal('Asia/Novosibirsk'),
          Type.Literal('Asia/Rangoon'),
          Type.Literal('Asia/Bangkok'),
          Type.Literal('Asia/Krasnoyarsk'),
          Type.Literal('Asia/Hong_Kong'),
          Type.Literal('Asia/Irkutsk'),
          Type.Literal('Australia/Perth'),
          Type.Literal('Australia/Eucla'),
          Type.Literal('Asia/Tokyo'),
          Type.Literal('Asia/Seoul'),
          Type.Literal('Asia/Yakutsk'),
          Type.Literal('Australia/Adelaide'),
          Type.Literal('Australia/Darwin'),
          Type.Literal('Australia/Brisbane'),
          Type.Literal('Australia/Hobart'),
          Type.Literal('Asia/Vladivostok'),
          Type.Literal('Australia/Lord_Howe'),
          Type.Literal('Etc/GMT-11'),
          Type.Literal('Asia/Magadan'),
          Type.Literal('Pacific/Norfolk'),
          Type.Literal('Asia/Anadyr'),
          Type.Literal('Pacific/Auckland'),
          Type.Literal('Etc/GMT-12'),
          Type.Literal('Pacific/Chatham'),
          Type.Literal('Pacific/Tongatapu'),
          Type.Literal('Pacific/Kiritimati'),
        ],
        { description: "Fuseau horaire de la date d'envoi" },
      ),
    ),
    keyid: Type.String({ description: 'Clé API' }),
    nostop: Type.Optional(
      Type.String({
        description:
          'Si le message n’est pas à but commercial, vous pouvez faire une demande pour retirer l’obligation du STOP. Une fois votre demande validée par nos services, vous pourrez supprimer la mention STOP SMS en ajoutant nostop = "1"',
      }),
    ),
    num: Type.String({
      description:
        'Numero de téléphone au format national (exemple 0680010203) ou international (example 33680010203)',
    }),
    numAzur: Type.Optional(Type.Literal('1')),
    sms: Type.String({
      description:
        "Message à envoyer aux destinataires. Le message doit être encodé au format utf-8 et ne contenir que des caractères existant dans l'alphabet GSM. Il est également possible d'envoyer (à l'étranger uniquement) des SMS en UCS-2, cf paramètre ucs2 pour plus de détails.",
    }),
    smslong: Type.Optional(
      Type.String({
        description:
          'Le SMS long permet de dépasser la limite de 160 caractères en envoyant un message constitué\nde plusieurs SMS.\nIl est possible d’envoyer jusqu’à 6 SMS concaténés pour une longueur totale maximale de 918\ncaractères par message.\nPour des raisons technique, la limite par SMS concaténé étant de 153 caractères.\nEn cas de modification de l’émetteur, il faut considérer l’ajout automatique de 12 caractères\ndu « STOP SMS ».\nPour envoyer un smslong, il faut ajouter le paramètre smslong aux appels. La valeur de SMS doit être le nombre maximum de sms concaténé autorisé.   Pour ne pas avoir ce message d’erreur et obtenir un calcul dynamique du nombre de SMS alors il faut renseigner smslong = "999"\n',
      }),
    ),
    tracker: Type.Optional(
      Type.String({
        description:
          'Le tracker doit être une chaine alphanumérique de moins de 50 caractères. Ce tracker sera ensuite renvoyé en paramètre des urls pour les retours des accusés de réception. ',
      }),
    ),
    ucs2: Type.Optional(
      Type.String({
        description:
          'Il est également possible d’envoyer des SMS en alphabet non latin (russe, chinois, arabe, etc) sur\nles numéros hors France métropolitaine.\nPour ce faire, la requête devrait être encodée au format UTF-8 et contenir l’argument ucs2 = "1"\nDu fait de contraintes techniques, 1 SMS unique ne pourra pas dépasser 70 caractères (au lieu\ndes 160 usuels) et dans le cas de SMS long, chaque sms ne pourra dépasser 67 caractères.\n',
      }),
    ),
  },
  {
    ref: 'SmsUniqueRequest',
    examples: [
      {
        emetteur: 'iSendPro',
        keyid: 'VOTRE_KEYID',
        num: '0600123456',
        sms: 'Bonjour! Bienvenue sur iSendPro!',
      },
    ],
  },
)

export type SmsUniqueRequest = Static<typeof SmsUniqueRequestSchema>

export const SubaccountAddRequestSchema = Type.Object(
  {
    keyid: Type.String(),
    subAccountEdit: Type.Literal('addAccount'),
    subAccountLogin: Type.String(),
    subAccountPassword: Type.String(),
  },
  { ref: 'SubaccountAddRequest' },
)

export type SubaccountAddRequest = Static<typeof SubaccountAddRequestSchema>

export const SubaccountAddResponseSchema = Type.Object(
  {
    etat: Type.Optional(
      Type.Object({
        etat: Type.Optional(
          Type.Array(
            Type.Object({
              code: Type.Optional(Type.Number()),
              message: Type.Optional(Type.String()),
              subAccountId: Type.Optional(Type.String()),
              subAccountKeyId: Type.Optional(Type.String()),
              subAccountLogin: Type.Optional(Type.String()),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'SubaccountAddResponse' },
)

export type SubaccountAddResponse = Static<typeof SubaccountAddResponseSchema>

export const SubaccountRequestSchema = Type.Object(
  {
    keyid: Type.String({ description: 'Clé API' }),
    subAccountAddCredit: Type.Optional(Type.String({ description: 'montant du crédit à ajouter' })),
    subAccountCountryCode: Type.Optional(Type.String()),
    subAccountEdit: Type.Union(
      [Type.Literal('setPrice'), Type.Literal('addCredit'), Type.Literal('setRestriction')],
      {
        description:
          'action à réaliser soit setPrice pour définir un prix ou addCredit pour ajouter du credit ou setRestriction modifier la restriction stop /',
      },
    ),
    subAccountKeyId: Type.Optional(Type.String({ description: 'keyid du sous-compte' })),
    subAccountPrice: Type.Optional(Type.String()),
    subAccountRestrictionStop: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
    subAccountRestrictionTime: Type.Optional(Type.Union([Type.Literal('0'), Type.Literal('1')])),
  },
  { ref: 'SubaccountRequest' },
)

export type SubaccountRequest = Static<typeof SubaccountRequestSchema>

export const SubaccountResponseSchema = Type.Object(
  {
    etat: Type.Optional(
      Type.Object({
        etat: Type.Optional(
          Type.Array(
            Type.Object({
              code: Type.Optional(Type.String()),
              message: Type.Optional(Type.String()),
              subAccountId: Type.Optional(Type.String()),
              subAccountKeyid: Type.Optional(Type.String()),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'SubaccountResponse' },
)

export type SubaccountResponse = Static<typeof SubaccountResponseSchema>
